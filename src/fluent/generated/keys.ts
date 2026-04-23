import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'e3e9d60220a24ebe93f8b77b70d7e34c'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'c90c50bbff264fa3b735c04fdc06da13'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'ebc23b119213412eb39052674883676e'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1b36e58ee5be48908ab9a032f07723b1'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'deeec9f535634b74960e09d2d7a79606'
                    }
                }
            }
        }
    }
}
