var HotsCspClient = Class.create();
HotsCspClient.prototype = {
    initialize: function() {
        this.CACHE_TABLE = 'x_snc_lf_hots_craft_cache';
        this.DRAFT_TABLE = 'x_snc_lf_hots_craft_draft';
    },

    getStoreConfig: function() {
        var owner = gs.getProperty('x_snc_lf_hots.csp_store_owner', 'leojacinto');
        var repo = gs.getProperty('x_snc_lf_hots.csp_store_repo', 'open-weights-memer-crafts');
        var branch = gs.getProperty('x_snc_lf_hots.csp_store_branch', 'main');
        return {
            owner: owner,
            repo: repo,
            branch: branch,
            rawBase: 'https://raw.githubusercontent.com/' + owner + '/' + repo + '/' + branch + '/.csp_store',
            storeUri: 'csp+https://github.com/' + owner + '/' + repo,
            webUrl: 'https://github.com/' + owner + '/' + repo
        };
    },

    _httpGet: function(url) {
        var req = new sn_ws.RESTMessageV2();
        req.setEndpoint(url);
        req.setHttpMethod('GET');
        req.setRequestHeader('Accept', 'application/json, text/plain, */*');
        req.setRequestHeader('User-Agent', 'ServiceNow-HeartOfTheSwarm-CSP/1.0');
        var res = req.execute();
        return {
            statusCode: res.getStatusCode(),
            body: res.getBody()
        };
    },

    _stripShaPrefix: function(digest) {
        if (!digest) {
            return '';
        }
        return String(digest).replace(/^sha256:/i, '').trim();
    },

    _joinArray: function(arr) {
        if (!arr || !arr.length) {
            return '';
        }
        return arr.join(', ');
    },

    syncFromGitHub: function() {
        var cfg = this.getStoreConfig();
        var catalogUrl = cfg.rawBase + '/crafts_catalog.json';
        var catRes = this._httpGet(catalogUrl);
        if (catRes.statusCode < 200 || catRes.statusCode >= 300) {
            return {
                status: 'error',
                message: 'Failed to fetch CSP catalog from GitHub (' + catalogUrl + '), HTTP ' + catRes.statusCode
            };
        }

        var catalog;
        try {
            catalog = JSON.parse(catRes.body);
        } catch (ex) {
            return {
                status: 'error',
                message: 'Invalid JSON in crafts_catalog.json: ' + ex.message
            };
        }

        var craftsMap = catalog.crafts || {};
        var synced = 0;
        var skippedRevoked = 0;
        var craftSummaries = [];
        var nowGdt = new GlideDateTime();

        for (var craftId in craftsMap) {
            if (!Object.prototype.hasOwnProperty.call(craftsMap, craftId)) {
                continue;
            }
            var entry = craftsMap[craftId] || {};
            var digest = entry.default_revision_digest || '';
            var isRevoked = entry.default_revision_revoked === true;

            // Verify live craft_index.json for latest revision & revocation status
            var indexUrl = cfg.rawBase + '/crafts/' + craftId + '/craft_index.json';
            var idxRes = this._httpGet(indexUrl);
            if (idxRes.statusCode >= 200 && idxRes.statusCode < 300) {
                try {
                    var idxObj = JSON.parse(idxRes.body);
                    if (idxObj.default_revision_digest) {
                        digest = idxObj.default_revision_digest;
                    }
                    if (idxObj.revoked === true) {
                        isRevoked = true;
                    }
                    if (idxObj.revisions && digest && idxObj.revisions[digest] && idxObj.revisions[digest].revoked === true) {
                        isRevoked = true;
                    }
                } catch (idxErr) {
                    gs.warn('HotsCspClient: Could not parse craft_index.json for ' + craftId + ': ' + idxErr.message);
                }
            }

            var hexDigest = this._stripShaPrefix(digest);
            var craftBody = '';
            if (!isRevoked && hexDigest) {
                var mdUrl = cfg.rawBase + '/crafts/' + craftId + '/revisions/' + hexDigest + '/CRAFT.md';
                var mdRes = this._httpGet(mdUrl);
                if (mdRes.statusCode >= 200 && mdRes.statusCode < 300) {
                    craftBody = mdRes.body || '';
                }
            } else if (isRevoked) {
                skippedRevoked++;
            }

            var gr = new GlideRecordSecure(this.CACHE_TABLE);
            gr.addQuery('craft_id', craftId);
            gr.query();
            var exists = gr.next();
            if (!exists) {
                gr.initialize();
                gr.setValue('craft_id', craftId);
            }
            gr.setValue('name', entry.default_revision_name || craftId);
            gr.setValue('description', entry.description || '');
            gr.setValue('kinds', this._joinArray(entry.kinds));
            gr.setValue('tags', this._joinArray(entry.tags));
            gr.setValue('authors', this._joinArray(entry.authors));
            gr.setValue('applicability_contexts', this._joinArray(entry.applicability_contexts));
            gr.setValue('exclusion_contexts', this._joinArray(entry.exclusion_contexts));
            gr.setValue('revision_digest', digest);
            gr.setValue('revoked', isRevoked);
            gr.setValue('store_uri', catalog.store_uri || cfg.storeUri);
            gr.setValue('craft_body', isRevoked ? '[REVOKED IN CSP STORE]' : craftBody);
            gr.setValue('last_synced', nowGdt.getValue());

            var savedId = exists ? gr.update() : gr.insert();
            if (savedId) {
                synced++;
                craftSummaries.push({
                    craft_id: craftId,
                    name: entry.default_revision_name || craftId,
                    revision_digest: digest,
                    revoked: isRevoked,
                    description: entry.description || ''
                });
            }
        }

        return {
            status: 'success',
            csp_spec: catalog.csp_spec || '0.19.0',
            store_uri: catalog.store_uri || cfg.storeUri,
            web_url: cfg.webUrl,
            synced_count: synced,
            revoked_count: skippedRevoked,
            crafts: craftSummaries
        };
    },

    _hasCachedCrafts: function() {
        var ga = new GlideAggregate(this.CACHE_TABLE);
        ga.addAggregate('COUNT');
        ga.query();
        if (ga.next()) {
            return parseInt(ga.getAggregate('COUNT'), 10) > 0;
        }
        return false;
    },

    searchCrafts: function(queryText, includeBody) {
        if (!this._hasCachedCrafts()) {
            this.syncFromGitHub();
        }

        var rawQuery = (queryText || '').toLowerCase().trim();
        var tokens = [];
        if (rawQuery) {
            var parts = rawQuery.split(/[^a-z0-9._-]+/);
            for (var i = 0; i < parts.length; i++) {
                if (parts[i] && parts[i].length >= 2) {
                    tokens.push(parts[i]);
                }
            }
        }

        var matches = [];
        var gr = new GlideRecordSecure(this.CACHE_TABLE);
        gr.addQuery('revoked', false);
        gr.orderByDesc('last_synced');
        gr.query();

        while (gr.next()) {
            var name = gr.getValue('name') || '';
            var desc = gr.getValue('description') || '';
            var tags = gr.getValue('tags') || '';
            var kinds = gr.getValue('kinds') || '';
            var appCtx = gr.getValue('applicability_contexts') || '';
            var excCtx = gr.getValue('exclusion_contexts') || '';
            var body = gr.getValue('craft_body') || '';
            var haystack = (name + ' ' + desc + ' ' + tags + ' ' + kinds + ' ' + appCtx + ' ' + body).toLowerCase();

            var score = 0;
            if (tokens.length === 0) {
                score = 1;
            } else {
                for (var t = 0; t < tokens.length; t++) {
                    if (haystack.indexOf(tokens[t]) >= 0) {
                        score += 1;
                        if (name.toLowerCase().indexOf(tokens[t]) >= 0 || tags.toLowerCase().indexOf(tokens[t]) >= 0) {
                            score += 2;
                        }
                    }
                }
            }

            if (score > 0) {
                var item = {
                    craft_id: gr.getValue('craft_id'),
                    name: name,
                    description: desc,
                    kinds: kinds,
                    tags: tags,
                    applicability_contexts: appCtx,
                    exclusion_contexts: excCtx,
                    revision_digest: gr.getValue('revision_digest'),
                    store_uri: gr.getValue('store_uri'),
                    relevance_score: score
                };
                if (includeBody) {
                    item.craft_body = body;
                }
                matches.push(item);
            }
        }

        matches.sort(function(a, b) {
            return b.relevance_score - a.relevance_score;
        });

        var cfg = this.getStoreConfig();
        return {
            status: 'success',
            query: queryText || '',
            store_uri: cfg.storeUri,
            match_count: matches.length,
            crafts: matches.slice(0, 5)
        };
    },

    getCraft: function(craftIdOrName) {
        if (!craftIdOrName) {
            return { status: 'error', message: 'craft_id or name is required.' };
        }
        if (!this._hasCachedCrafts()) {
            this.syncFromGitHub();
        }

        var gr = new GlideRecordSecure(this.CACHE_TABLE);
        var qc = gr.addQuery('craft_id', craftIdOrName);
        qc.addOrCondition('name', craftIdOrName);
        gr.query();

        if (!gr.next()) {
            return {
                status: 'not_found',
                message: 'No cached Craft matched: ' + craftIdOrName
            };
        }

        if (gr.getValue('revoked') === '1' || gr.getValue('revoked') === 'true') {
            return {
                status: 'revoked',
                craft_id: gr.getValue('craft_id'),
                name: gr.getValue('name'),
                message: 'This Craft has been revoked in the CSP store and must not be used.'
            };
        }

        return {
            status: 'success',
            craft_id: gr.getValue('craft_id'),
            name: gr.getValue('name'),
            description: gr.getValue('description'),
            kinds: gr.getValue('kinds'),
            tags: gr.getValue('tags'),
            authors: gr.getValue('authors'),
            applicability_contexts: gr.getValue('applicability_contexts'),
            exclusion_contexts: gr.getValue('exclusion_contexts'),
            revision_digest: gr.getValue('revision_digest'),
            store_uri: gr.getValue('store_uri'),
            craft_body: gr.getValue('craft_body')
        };
    },

    sanitizeText: function(text) {
        var input = String(text || '');
        var findings = [];
        var rules = [
            { label: 'GitHub Token', regex: /\b(gh[pousr]_[A-Za-z0-9_]{20,})\b/g, replacement: '[REDACTED_GITHUB_TOKEN]' },
            { label: 'Google API Key', regex: /\b(AIza[0-9A-Za-z\-_]{20,})\b/g, replacement: '[REDACTED_API_KEY]' },
            { label: 'Generic Secret Key', regex: /\b(sk-[A-Za-z0-9\-_]{20,})\b/g, replacement: '[REDACTED_SECRET_KEY]' },
            { label: 'Bearer Token', regex: /(Bearer\s+[A-Za-z0-9\-._~+/]+=*)/gi, replacement: 'Bearer [REDACTED_TOKEN]' },
            { label: 'Private Key Block', regex: /-----BEGIN [A-Z ]+PRIVATE KEY-----[\s\S]*?-----END [A-Z ]+PRIVATE KEY-----/g, replacement: '[REDACTED_PRIVATE_KEY]' },
            { label: 'ServiceNow Hostname', regex: /https?:\/\/[a-z0-9-]+\.service-now\.com/gi, replacement: 'https://<instance>.service-now.com' },
            { label: 'Email Address', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, replacement: '[REDACTED_EMAIL]' },
            { label: 'IPv4 Address', regex: /\b(?:\d{1,3}\.){3}\d{1,3}\b/g, replacement: '[REDACTED_IP]' }
        ];

        var sanitized = input;
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            if (rule.regex.test(sanitized)) {
                findings.push(rule.label);
                sanitized = sanitized.replace(rule.regex, rule.replacement);
            }
        }

        return {
            sanitized: sanitized,
            findings: findings,
            clean: true
        };
    },

    _slugify: function(str) {
        return String(str || 'servicenow-swarm-craft')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .substring(0, 64) || 'servicenow-swarm-craft';
    },

    buildCraftMarkdown: function(opts) {
        var slug = this._slugify(opts.title);
        var kinds = opts.kinds || 'failure,procedure';
        var tags = opts.tags || 'servicenow,otto,build-agent';
        var appCtx = opts.applicability || 'ServiceNow platform development and AI agent execution';
        var excCtx = opts.exclusion || 'Unrelated non-ServiceNow workloads';
        var desc = (opts.summary || opts.title || '').replace(/\r?\n/g, ' ').trim();

        var lines = [];
        lines.push('---');
        lines.push('name: ' + slug);
        lines.push('description: "' + desc.replace(/"/g, '\\"') + '"');
        lines.push('kinds: [' + kinds + ']');
        lines.push('tags: [' + tags + ']');
        lines.push('applicability_contexts:');
        lines.push('  - "' + appCtx.replace(/"/g, '\\"') + '"');
        lines.push('exclusion_contexts:');
        lines.push('  - "' + excCtx.replace(/"/g, '\\"') + '"');
        lines.push('---');
        lines.push('');
        lines.push('# ' + (opts.title || slug));
        lines.push('');
        lines.push('## Lesson Summary');
        lines.push(opts.summary || 'Captured from ServiceNow Swarm execution.');
        lines.push('');
        lines.push('## Verified Fix / Correct Pattern');
        lines.push(opts.resolution || 'Apply the verified ServiceNow platform pattern.');
        if (opts.antipattern) {
            lines.push('');
            lines.push('## Anti-Pattern to Avoid');
            lines.push(opts.antipattern);
        }
        lines.push('');
        lines.push('## Provenance');
        lines.push('- Source Channel: ' + (opts.source_type || 'otto'));
        lines.push('- Source Skill / Agent: ' + (opts.source_agent || 'Heart of the Swarm'));
        lines.push('- Governance: Staged in ServiceNow for human approval before CSP publish.');
        return lines.join('\n');
    },

    captureLessonDraft: function(opts) {
        if (!opts || !opts.title || !opts.summary) {
            return {
                status: 'error',
                message: 'Both title and summary are required to stage a Craft draft.'
            };
        }

        var rawMd = opts.proposed_craft_md || this.buildCraftMarkdown(opts);
        var san = this.sanitizeText(rawMd);
        var titleSan = this.sanitizeText(opts.title);
        var notes = san.findings.length > 0
            ? 'Auto-redacted sensitive patterns before staging: ' + san.findings.join(', ')
            : 'No sensitive tokens, hostnames, or emails detected.';

        var gr = new GlideRecordSecure(this.DRAFT_TABLE);
        if (!gr.canCreate()) {
            return {
                status: 'error',
                message: 'Current user does not have create permission on Swarm Craft Draft.'
            };
        }

        gr.initialize();
        gr.setValue('title', titleSan.sanitized);
        gr.setValue('source_type', opts.source_type || 'otto');
        gr.setValue('source_agent', opts.source_agent || 'Heart of the Swarm');
        gr.setValue('source_record', opts.source_record || '');
        gr.setValue('kinds', opts.kinds || 'failure,procedure');
        gr.setValue('tags', opts.tags || 'servicenow,swarm,csp');
        gr.setValue('applicability_contexts', opts.applicability || '');
        gr.setValue('exclusion_contexts', opts.exclusion || '');
        gr.setValue('proposed_craft_md', san.sanitized);
        gr.setValue('sanitization_passed', true);
        gr.setValue('sanitization_notes', notes);
        gr.setValue('approval_state', 'pending_approval');

        var sysId = gr.insert();
        if (!sysId) {
            return {
                status: 'error',
                message: 'Failed to insert Swarm Craft Draft: ' + gr.getLastErrorMessage()
            };
        }

        var verify = new GlideRecordSecure(this.DRAFT_TABLE);
        if (!verify.get(sysId)) {
            return {
                status: 'error',
                message: 'Draft inserted but could not be verified: ' + sysId
            };
        }

        return {
            status: 'success',
            sys_id: sysId,
            number: verify.getValue('number'),
            title: verify.getValue('title'),
            approval_state: verify.getValue('approval_state'),
            sanitization_passed: true,
            sanitization_notes: notes
        };
    },

    harvestExecutionPlan: function(planSysId) {
        if (!planSysId) {
            return { status: 'error', message: 'execution_plan_sys_id is required.' };
        }

        var planGr = new GlideRecord('sn_aia_execution_plan');
        if (!planGr.get(planSysId)) {
            return { status: 'error', message: 'Otto Execution Plan not found: ' + planSysId };
        }

        var objective = planGr.getValue('objective') || 'Otto Execution Plan Lesson';
        var agentName = planGr.getDisplayValue('agent') || planGr.getDisplayValue('usecase') || 'ServiceNow Otto Skill';
        var state = planGr.getValue('state') || '';
        var stateReason = planGr.getValue('state_reason') || '';

        var taskLines = [];
        var taskGr = new GlideRecord('sn_aia_execution_task');
        taskGr.addQuery('execution_plan', planSysId);
        taskGr.orderBy('order');
        taskGr.setLimit(15);
        taskGr.query();
        while (taskGr.next()) {
            var desc = taskGr.getValue('description') || taskGr.getValue('type') || 'Task';
            var status = taskGr.getValue('status') || '';
            var out = (taskGr.getValue('output') || '').substring(0, 400);
            taskLines.push('- [' + status + '] ' + desc + (out ? ': ' + out : ''));
        }

        var summaryText = 'Harvested from Otto Execution Plan (' + state + '). Objective: ' + objective;
        if (stateReason) {
            summaryText += '\nState Reason: ' + stateReason;
        }
        var resolutionText = taskLines.length > 0
            ? 'Observed execution trace across Otto tools:\n' + taskLines.join('\n')
            : 'Review the linked Otto execution plan and document the verified guardrail before approving.';

        return this.captureLessonDraft({
            title: 'Otto Lesson: ' + objective.substring(0, 120),
            source_type: 'execution_plan',
            source_agent: agentName,
            source_record: 'sn_aia_execution_plan:' + planSysId,
            kinds: state === 'completed' ? 'insight,procedure' : 'failure,procedure',
            tags: 'servicenow,otto,harvested',
            applicability: 'When running ServiceNow Otto skill or agent: ' + agentName,
            exclusion: 'Non-ServiceNow contexts',
            summary: summaryText,
            resolution: resolutionText
        });
    },

    type: 'HotsCspClient'
};
