import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_craft_cache_create: {
                        table: 'sys_security_acl'
                        id: '502873a435fe46c0987ed3ad8b40ecef'
                    }
                    acl_craft_cache_delete: {
                        table: 'sys_security_acl'
                        id: '325d2eec96c946d594d3f1706dba5cb0'
                    }
                    acl_craft_cache_read: {
                        table: 'sys_security_acl'
                        id: '5e0920015f114a9285ce891b30622f09'
                    }
                    acl_craft_cache_write: {
                        table: 'sys_security_acl'
                        id: 'fe7ea7098b224e7c86b4b295daa4baa2'
                    }
                    acl_craft_draft_create: {
                        table: 'sys_security_acl'
                        id: 'c9c7a942a8af425b9ed11fafbc808263'
                    }
                    acl_craft_draft_delete: {
                        table: 'sys_security_acl'
                        id: 'ffb38aa3740e4ca4bc370116647a9a9c'
                    }
                    acl_craft_draft_read: {
                        table: 'sys_security_acl'
                        id: 'c2e189da8ad24840839e326f1a1ec578'
                    }
                    acl_craft_draft_write: {
                        table: 'sys_security_acl'
                        id: '483ccbf9372a4ff2b396cd6d48003c9e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '365028b928df403a9860aa17717cf40a'
                    }
                    hots_app_menu: {
                        table: 'sys_app_application'
                        id: '6cf3dd143b5e4cbc951e5331eb593c2b'
                    }
                    hots_ba_csp_skill: {
                        table: 'sn_build_agent_instruction'
                        id: '87807cf16a5b48e2bdafc374a5b86760'
                    }
                    hots_ba_global_rule: {
                        table: 'sn_build_agent_instruction'
                        id: '60e56672360a4f3eb383556234883ff7'
                    }
                    hots_br_auto_harvest_failed_plan: {
                        table: 'sys_script'
                        id: '9ea7406cf9b54525884d73302e0589c9'
                    }
                    hots_craft_advisor_acl: {
                        table: 'sys_security_acl'
                        id: '49fd4bb89b6d44fda217cf07f7973d2a'
                    }
                    hots_craft_advisor_agent: {
                        table: 'sn_aia_agent'
                        id: '0a158fae192c4269b10a9990c93d531c'
                    }
                    hots_csp_client_si: {
                        table: 'sys_script_include'
                        id: '875df61994164aea9f388dfd3c931139'
                    }
                    hots_csp_knowledge_loop_acl: {
                        table: 'sys_security_acl'
                        id: '001308e05e384d48ac57ce7d03a92101'
                    }
                    hots_csp_knowledge_loop_workflow: {
                        table: 'sn_aia_usecase'
                        id: '73f630748efe4081a20bdf434582db4e'
                    }
                    hots_lesson_harvester_acl: {
                        table: 'sys_security_acl'
                        id: '0bc64a58f19c46a8af10eda01d72939b'
                    }
                    hots_lesson_harvester_agent: {
                        table: 'sn_aia_agent'
                        id: 'b2813faca9574769804710e233825b5b'
                    }
                    hots_mod_ba_instructions: {
                        table: 'sys_app_module'
                        id: '74b785f169f54c31b0bbe7c2b30fee2a'
                    }
                    hots_mod_craft_cache: {
                        table: 'sys_app_module'
                        id: '289e803cfd8f4723b86f3d5fed300680'
                    }
                    hots_mod_craft_drafts: {
                        table: 'sys_app_module'
                        id: 'bfd942edf7574af28d457b9b6338126c'
                    }
                    hots_mod_otto_plans: {
                        table: 'sys_app_module'
                        id: '67dd3eaca67a4736b4f7bb5eb39d49d3'
                    }
                    hots_mod_overview: {
                        table: 'sys_app_module'
                        id: '2bb960d2c02941e094d1eb3d1da68a75'
                    }
                    hots_overview_public: {
                        table: 'sys_public'
                        id: '871a89efccd34a1d854bb3094297d072'
                    }
                    hots_prop_auto_harvest: {
                        table: 'sys_properties'
                        id: '8a659bcca1754943b29e957861a49704'
                    }
                    hots_prop_store_branch: {
                        table: 'sys_properties'
                        id: '8b82ff895292423c81e0dd25d6df4d08'
                    }
                    hots_prop_store_owner: {
                        table: 'sys_properties'
                        id: 'd8576781b0ac40dc89cf815cc34d96bc'
                    }
                    hots_prop_store_repo: {
                        table: 'sys_properties'
                        id: '07a4a63629ea498fa19095c18b4d8f0c'
                    }
                    hots_route_draft: {
                        table: 'sys_ws_operation'
                        id: 'f6a76d7d0e7749b1ab6bf1b64d58f8ca'
                    }
                    hots_route_harvest: {
                        table: 'sys_ws_operation'
                        id: '121371a03415436ab27d121139e58499'
                    }
                    hots_route_search: {
                        table: 'sys_ws_operation'
                        id: '01572dc970474af585d166f277920bce'
                    }
                    hots_route_sync: {
                        table: 'sys_ws_operation'
                        id: '8f428bb1d50e47b49b541950ee01c35b'
                    }
                    hots_sched_daily_csp_sync: {
                        table: 'sysauto_script'
                        id: '2eb2656ace094e0bb6e113dcdcf424f5'
                    }
                    hots_swarm_rest_api: {
                        table: 'sys_ws_definition'
                        id: '98f0cc6eb74d469e85721f7b6cdb8208'
                    }
                    hots_ui_approve_draft: {
                        table: 'sys_ui_action'
                        id: '6bcfeff058ac470fabd4cbcf98145815'
                    }
                    hots_ui_harvest_otto_plan: {
                        table: 'sys_ui_action'
                        id: '0ba68c83013a420d890d7664c61893ea'
                    }
                    hots_ui_sync_github: {
                        table: 'sys_ui_action'
                        id: '9031912ba9ef454fa9fdd0c79af9b4b8'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '50b4d4f5bddc4551aee068cb8be9bbb9'
                    }
                    src_server_HotsCspClient_server_js: {
                        table: 'sys_module'
                        id: '5c573f21f00144f78d83ec0ce3047e7d'
                    }
                }
                composite: [
                    {
                        table: 'sn_aia_version'
                        id: '0086c52ee18140ee9ef910266beb833b'
                        key: {
                            target_id: 'b2813faca9574769804710e233825b5b'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '020f4edb59cc4acbbb4adc3bd3736669'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '02d1713e19ee479abd0639785e61712e'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_record'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0612492689d6485cab56caf79e32d1cb'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_agent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '071651b6348a4026a1106fd45c87e5ea'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0867af53170141858d30efc63ac0f4e0'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'exclusion_contexts'
                            position: '16'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '09b0cbe4bd99412e8a32debbede99a6a'
                        key: {
                            agent: 'b2813faca9574769804710e233825b5b'
                            tool: '5dbed6dfd1a14d3aa2b1235243058806'
                            name: 'HOTS Harvest Otto Execution Plan'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '0a6c6a57454a42c29cfa2649f0ebce1b'
                        key: {
                            agent: 'b2813faca9574769804710e233825b5b'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '0c58097b76fd4e5baaed2bf5b7764bfd'
                        key: {
                            role: {
                                id: 'fdf554abf15646818b0a5bf5bc5f4318'
                                key: {
                                    name: 'x_snc_lf_hots.admin'
                                }
                            }
                            contains: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c8128fce18c43368a381a704394e7af'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'proposed_craft_md'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '0d52b969de9d409ca7bb3fd7417679b2'
                        key: {
                            name: 'HOTS Fetch Craft by ID'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0fcabade0f044656a5afb82319d81cfc'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '10974c531614417d818de1bbe9899a1c'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'published_digest'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '129f239df22e493385137901d4ca6813'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kinds'
                            position: '9'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '137c1cc7d1834c2ca70d94276446598a'
                        key: {
                            target_id: '0a158fae192c4269b10a9990c93d531c'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1421ca2f1a0a473ea0036ffcb55e1be0'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1862f7d946744c0fa5eec38f9e194cf0'
                        key: {
                            sys_security_acl: 'c9c7a942a8af425b9ed11fafbc808263'
                            sys_user_role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1d4368c6352c4ed197436eb69d17f447'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'exclusion_contexts'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e2c13e588bc494aa94f98be0d40ce19'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_type'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ec2076efcc7472a98a6054b5684bb10'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'tags'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1f7cd34bde314d2cb67c24c4ff30c49b'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'applicability_contexts'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '21ebc7ef6e634a0783040e416c94793c'
                        key: {
                            sys_ui_action: '9031912ba9ef454fa9fdd0c79af9b4b8'
                            sys_user_role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '221cbbab2cf24c5691868ef656bbb7cd'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'published_digest'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a585e66fb6d49c5be3fb1bfd16fb40e'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2bddffccc8d54f72b8afd4a9f12f88f1'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'published_craft_id'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2bde607f40a44a1e94ebe5bb956834ad'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'exclusion_contexts'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2d13e7efefa04889951e04ac4bc409b4'
                        key: {
                            sys_security_acl: '5e0920015f114a9285ce891b30622f09'
                            sys_user_role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e1f46273c5a430285fe07a57ce61774'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'sanitization_passed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fa55cdac2cb4a9a9a8fc5b9e6cd00c7'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'authors'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3057ede1c1094ff9820f2c290cf6b949'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_type'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '3347b37ddae74ff7beba807234041973'
                        key: {
                            name: 'Heart of the Swarm CSP Team'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '37d6ec6a1ffe4b778e9a8036460af582'
                        key: {
                            sys_ui_form: {
                                id: 'cf05548e0b80483a8e294a62c106e316'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3a7b503f5c6948ee915ad677b62cb827'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'kinds'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3d73a9c653b7468da95a612f38b952a2'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '2'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3dc76c27913e4479a9ba3d522b577f0e'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3de06799d5184cd8a033217980a40b4e'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f8e7c5e1ffc4babb613b19550650b7c'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '407db58c602a4524939b563df42c0974'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'revision_digest'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4280f860f047443b801eb06c5facaebf'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source_record'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '42f6741abcf24266b9ecaab41b590e74'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '468dd97232dd440ebab9ea28b6abd638'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source_agent'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '47ee641fb9894c0b8c5ae6d470c18dc7'
                        key: {
                            sys_ui_form: {
                                id: 'dc3d11ab759a49b09777318fa5e0b20d'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4aa36477c7274e8e9ab149b3814ea6fe'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '4b4cc449eea44ce7821e8b9502282ecd'
                        key: {
                            endpoint: 'x_snc_lf_hots_heart_of_the_swarm.do'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4c5a4bb076a941b589d914307621b76b'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approval_state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '4d27114ec257462a81dfd11107605833'
                        key: {
                            usecase_configuration: '73f630748efe4081a20bdf434582db4e'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4da8b076062d4300923bb9093e0a06ed'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'kinds'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4dd7a440330f40ed8050f2d6246acc50'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tags'
                            position: '10'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '4e55bae720c8413b85d6baa1b1cb98a8'
                        key: {
                            name: 'HOTS Sync GitHub CSP Store'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4f02e18c096747e1833119c49d8d7bfa'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5051286db55f4ddba77d5d57775ef140'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'exclusion_contexts'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '5634c4471a3f4560a6a783987ed61bde'
                        key: {
                            agent: '0a158fae192c4269b10a9990c93d531c'
                            team: {
                                id: '3347b37ddae74ff7beba807234041973'
                                key: {
                                    name: 'Heart of the Swarm CSP Team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '57ff7038d368406eb41d989aed7534fb'
                        key: {
                            name: 'x_snc_lf_hots.user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58c693be6dc64103aa618d133f37c363'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'kinds'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5ab705eab64e400ea25fca0926fa895b'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5aba1717a2b14398a4313d9f159da71c'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            caption: 'Swarm Craft Draft'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5b7e273c8d51409e8867574c13b30479'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'revoked'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5bcfc4e39f8c4f5fa5d1ef866b2eb5a0'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'applicability_contexts'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c8475bc17f94057afe0ad8c71c06eaa'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'last_synced'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5d613f720e124ae1adc023b70b0799da'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'store_uri'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '5dbed6dfd1a14d3aa2b1235243058806'
                        key: {
                            name: 'HOTS Harvest Otto Execution Plan'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f81eb98699b4c8a8f17ca1ff3f6a7ab'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'applicability_contexts'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5fd4a8820fe34e80875d1a11e18a1934'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_synced'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '60770918925142a884bdc6f47508511d'
                        key: {
                            category: 'x_snc_lf_hots_craft_draft'
                            prefix: 'CRD'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '608ab9b4582942939ae0fa42467f67c2'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'kinds'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6530bb91622e4cbbb838cb32be45aa09'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '6658383c38214be3a16a6fa53f0c483f'
                        key: {
                            agent: 'b2813faca9574769804710e233825b5b'
                            tool: 'a1a63461dab748f0832695aa8c698006'
                            name: 'HOTS Capture Lesson Draft'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '667e47ce64274dbb9bc681c31e8a1fc6'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_type'
                            value: 'otto'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '686b530367684c3e865580e3b2c93e26'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'revision_digest'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '698894205e774418bfcaf381f497f89f'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69df6bf093e34ba09e343e1a635287b8'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'published_craft_id'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '70b38c997e92450c92ed59e6156eea22'
                        key: {
                            agent: '0a158fae192c4269b10a9990c93d531c'
                            tool: 'e471a9fb6bcf453c84bb1736327760c9'
                            name: 'HOTS Search Swarm Crafts'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '71e8c79a0a074888af0a86ae4ed498c6'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7394072527f842f991141595c2dc4030'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '73f04c5ac573450b80ff16cc127b86cc'
                        key: {
                            agent: 'b2813faca9574769804710e233825b5b'
                            tool: 'c39353ba43bf44d197a5b8b33f3a9b14'
                            name: 'HOTS Check Existing Swarm Crafts'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '744a50fd56bc4e19b69d2fffbae1717c'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'sanitization_passed'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '75f58eef3062473ab51714ea9e3299f7'
                        key: {
                            agent: 'b2813faca9574769804710e233825b5b'
                            team: {
                                id: '3347b37ddae74ff7beba807234041973'
                                key: {
                                    name: 'Heart of the Swarm CSP Team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '767b5e66ea6b498d92755c7f416f86a2'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7808f92405fa4eca8071efb8e947c9a4'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '78b1edc0653b4fbd85a1ea1dfa134c6a'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'authors'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7abd5b3c28f840beb2ef36cf8daae3d1'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'applicability_contexts'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7b59a36b1e2e4b9fa27f92e2d4b343ec'
                        key: {
                            sys_security_acl: 'ffb38aa3740e4ca4bc370116647a9a9c'
                            sys_user_role: {
                                id: 'fdf554abf15646818b0a5bf5bc5f4318'
                                key: {
                                    name: 'x_snc_lf_hots.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7bde815d3ea04bcab54a216083ec979d'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'applicability_contexts'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7ff84e2f8a7840da90531f130de6ed52'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_agent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: '817ba3524d8843d79a5e8c4909bed55b'
                        key: {
                            agent_access_config: {
                                id: 'e1ea0446126f4a12bd4ab9d2d4f9e2b6'
                                key: {
                                    agent: '0a158fae192c4269b10a9990c93d531c'
                                }
                            }
                            role: {
                                id: '7d8ff76b23514dbd8b19525494b65811'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '825dacb416f84433bc1a81d7fe102122'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'title'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '83f6a8e3c0ad44c0a0ee196ae32befe9'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'last_synced'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '84abf4938e6f4da1aec246133c20dda3'
                        key: {
                            sys_security_acl: 'fe7ea7098b224e7c86b4b295daa4baa2'
                            sys_user_role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8754be2e131f4f43b47749da3b2246dc'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'proposed_craft_md'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '87819973152a4974a4872e17aedc9d5a'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'sanitization_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '880905fe749d4331a0c71d79845b7572'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'exclusion_contexts'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '88cce45516e541a2b84f335e1d562f9f'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8dc5d68abf014b1a811a146dbffee7f4'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'published_digest'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8de3d9394d4748a48e5f79a3d9bfafe3'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'craft_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: '907d6b40490e4852b70e98858d7644f8'
                        key: {
                            agent_access_config: {
                                id: '0a6c6a57454a42c29cfa2649f0ebce1b'
                                key: {
                                    agent: 'b2813faca9574769804710e233825b5b'
                                }
                            }
                            role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '90f37610f2b047d58d01f7bee3450bea'
                        key: {
                            agent: 'b2813faca9574769804710e233825b5b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91d58abb6ea24069af3e9317412d331f'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_type'
                            value: 'build_agent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '92fe4cfcd3364ac2a180ab86a9ac6d02'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9997a36ddf7a4930a8c393b1b55e193e'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'tags'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: '9a60cc8335cb47a58dfd655d363135b9'
                        key: {
                            agent_access_config: {
                                id: 'e1ea0446126f4a12bd4ab9d2d4f9e2b6'
                                key: {
                                    agent: '0a158fae192c4269b10a9990c93d531c'
                                }
                            }
                            role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '9a6cfdc0070e4edf8b856e71278189d0'
                        key: {
                            agent: '0a158fae192c4269b10a9990c93d531c'
                            tool: '0d52b969de9d409ca7bb3fd7417679b2'
                            name: 'HOTS Fetch Craft by ID'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9bbf434409b54779a161d73132e17b54'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '9f2489268e8b48a3838012325af97753'
                        key: {
                            agent: '0a158fae192c4269b10a9990c93d531c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1345a18e6c84529a95b1e9206dab2d4'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_record'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'a1a63461dab748f0832695aa8c698006'
                        key: {
                            name: 'HOTS Capture Lesson Draft'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a1e55302758442309db7ca6b13632d35'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sanitization_passed'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a1eb985f2d574e419ad40a0609aa2236'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a30524a146cd481c995957fe5ed61f3a'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5efd07dfe364143aef2aedabeb36818'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_type'
                            value: 'execution_plan'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a734a64e3df040d397b15059bf940bde'
                        key: {
                            sys_security_acl: '502873a435fe46c0987ed3ad8b40ecef'
                            sys_user_role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a876ee9b58264b24a884520806a303ce'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sanitization_notes'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a89d0bfc7d0b422a8960f88f14a039ae'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9f36e982f6740f488230a6119c1bd4d'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'sanitization_notes'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ab4f20e586c1487bba3e2d2204c5319e'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            caption: 'Swarm Craft Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'acc7ea2b8e74471cbc1197e00beeff10'
                        key: {
                            sys_security_acl: 'c2e189da8ad24840839e326f1a1ec578'
                            sys_user_role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'af98dedacd0a42259caee692d66f7346'
                        key: {
                            target_id: '73f630748efe4081a20bdf434582db4e'
                            version_name: 'V1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b35dee768f6b44e3b2940f525dc454fb'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'authors'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b3c8c63dee9648d6b4553d53f999b5c5'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'revoked'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b6c9dec9caf1404d8cf81d79eb801fa7'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'tags'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b7fdbff6a8754524ac403bf35af5993e'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ba8ecb0a7052472f9790623744fd165f'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kinds'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'badb818a568043cc877d455107c776a7'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                            value: 'draft'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc576477b626446d950f4a73c954dafd'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'applicability_contexts'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bd22af5d19b349de836f1971dd5088e8'
                        key: {
                            sys_security_acl: '483ccbf9372a4ff2b396cd6d48003c9e'
                            sys_user_role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be75724df1c24baf8268f769d2625667'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'published_craft_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bfc8f6e2936e4e47b2693c7af96863e5'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                            value: 'published'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'c39353ba43bf44d197a5b8b33f3a9b14'
                        key: {
                            name: 'HOTS Check Existing Swarm Crafts'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c5fea4db9d64466384f81177211f16ef'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c64c8c3f75a04339a2cc11d0785c53a7'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'store_uri'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c9236ccc8fa1410790f66982b6833522'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'craft_body'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: 'c97f9a2a67d6481f8bbb48b49774c14d'
                        key: {
                            agent_access_config: {
                                id: 'fa1c8dcc37a04265b7ea449c7f0695cc'
                                key: {
                                    agent: '73f630748efe4081a20bdf434582db4e'
                                }
                            }
                            role: {
                                id: '7d8ff76b23514dbd8b19525494b65811'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ccd650908a054594b9703e907eafaeb6'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'cde2fa9255694c0b90991f15e9ab0f7e'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'source_type'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'ce15800b705642129d915620b3731dd7'
                        key: {
                            sys_ui_action: '6bcfeff058ac470fabd4cbcf98145815'
                            sys_user_role: {
                                id: 'fdf554abf15646818b0a5bf5bc5f4318'
                                key: {
                                    name: 'x_snc_lf_hots.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'cf05548e0b80483a8e294a62c106e316'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd48321839ec441bd85d0ffc00d4183e9'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'revoked'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd58a1f42561946138301d0932bcccfcf'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'store_uri'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd58bfe9dd47145edabbaa5972523c9d3'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd5e2d492909d4e9fa4bd47763e299b44'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'craft_body'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd6fc6b825c1d4d7090485399f90b7dcd'
                        key: {
                            sys_security_acl: '325d2eec96c946d594d3f1706dba5cb0'
                            sys_user_role: {
                                id: 'fdf554abf15646818b0a5bf5bc5f4318'
                                key: {
                                    name: 'x_snc_lf_hots.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'da6bcf062f2243288707cff03822dbf8'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tags'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'dc3d11ab759a49b09777318fa5e0b20d'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dd09bc9ac5634cccbc02bcb73ff296b2'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'craft_id'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'e1ea0446126f4a12bd4ab9d2d4f9e2b6'
                        key: {
                            agent: '0a158fae192c4269b10a9990c93d531c'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'e471a9fb6bcf453c84bb1736327760c9'
                        key: {
                            name: 'HOTS Search Swarm Crafts'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e4c6769910c04d9b8b482b9c32b06935'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e8197f21a4714f038f3f2d70bd5955b7'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'exclusion_contexts'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e8b9008523344d6d91fadf7a075b468a'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'revision_digest'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebbd24efc7794a52885a6ae98f53aa6a'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ec46c43039e447a99744518fd3d67c98'
                        key: {
                            name: 'x_snc_lf_hots_craft_draft'
                            element: 'approval_state'
                            value: 'pending_approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'ed627cf8aa29453db6a795133f5c82a0'
                        key: {
                            agent: '0a158fae192c4269b10a9990c93d531c'
                            tool: '4e55bae720c8413b85d6baa1b1cb98a8'
                            name: 'HOTS Sync GitHub CSP Store'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: 'ee8f31707b3f4336be3150c2be3e8b7d'
                        key: {
                            agent_access_config: {
                                id: 'fa1c8dcc37a04265b7ea449c7f0695cc'
                                key: {
                                    agent: '73f630748efe4081a20bdf434582db4e'
                                }
                            }
                            role: {
                                id: '57ff7038d368406eb41d989aed7534fb'
                                key: {
                                    name: 'x_snc_lf_hots.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ef356a9426824bcbb26536af3ecb87c7'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'tags'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_mapping'
                        id: 'f14aa3c09e2f47e0a4b9780e5180e821'
                        key: {
                            agent_access_config: {
                                id: '0a6c6a57454a42c29cfa2649f0ebce1b'
                                key: {
                                    agent: 'b2813faca9574769804710e233825b5b'
                                }
                            }
                            role: {
                                id: '7d8ff76b23514dbd8b19525494b65811'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f28d14a0dc6840009d02eddf3c57ab22'
                        key: {
                            sys_ui_section: {
                                id: 'ab4f20e586c1487bba3e2d2204c5319e'
                                key: {
                                    name: 'x_snc_lf_hots_craft_cache'
                                    caption: 'Swarm Craft Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'craft_id'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f6dacce5a82b4b4b962cacbc03558648'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'craft_body'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7f3466b1db84b08963b66c4c08875d4'
                        key: {
                            sys_ui_section: {
                                id: '5aba1717a2b14398a4313d9f159da71c'
                                key: {
                                    name: 'x_snc_lf_hots_craft_draft'
                                    caption: 'Swarm Craft Draft'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'proposed_craft_md'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f93ea3883f074ba8b174fdab5da5563e'
                        key: {
                            name: 'x_snc_lf_hots_craft_cache'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'fa1c8dcc37a04265b7ea449c7f0695cc'
                        key: {
                            agent: '73f630748efe4081a20bdf434582db4e'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'fdf554abf15646818b0a5bf5bc5f4318'
                        key: {
                            name: 'x_snc_lf_hots.admin'
                        }
                    },
                ]
            }
        }
    }
}
