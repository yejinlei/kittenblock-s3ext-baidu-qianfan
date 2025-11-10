const {BlockType, ArgumentType} = Scratch
const formatMessage = Scratch.formatMessage;
const log = Scratch.log;

// 扩展图标
const menuIconURI = "data:image/png;base64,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";

class QianfanExtension {
    constructor(runtime) {
        this.runtime = runtime;
        this.conversationId = null;
        this.authorization = '';
        this.appId = '';
    }

    getInfo() {
        return {
            id: 'baidu-qianfan',
            name: '百度千帆对话',
            color1: '#0FBD8C',
            color2: '#0DA57A',
            menuIconURI: menuIconURI,
            blockIconURI: menuIconURI,
            blocks: [
                {
                    opcode: 'setAuthorization',
                    blockType: BlockType.COMMAND,
                    text: '设置百度千帆授权 [AUTH] 应用ID [APPID]',
                    arguments: {
                        AUTH: {
                            type: ArgumentType.STRING,
                            defaultValue: 'Bearer xxxxxxxxxx'
                        },
                        APPID: {
                            type: ArgumentType.STRING,
                            defaultValue: '请输入app_id'
                        }
                    }
                },
                {
                    opcode: 'createConversation',
                    blockType: BlockType.COMMAND,
                    text: '新建百度千帆对话ID'
                },
                {
                    opcode: 'sendMessage',
                    blockType: BlockType.REPORTER,
                    text: '发送百度千帆对话 [QUERY]',
                    arguments: {
                        QUERY: {
                            type: ArgumentType.STRING,
                            defaultValue: '你好'
                        }
                    }
                },
                {
                    opcode: 'setProxyUrl',
                    blockType: BlockType.COMMAND,
                    text: '设置跨域代理 [CORSURL]',
                    arguments: {
                        CORSURL: {
                            type: ArgumentType.STRING,
                            defaultValue: 'http://localhost:8080/proxy?url='
                        }
                    }
                }
            ],
            translation_map: {
                'zh-cn': {
                    '百度千帆对话': '百度千帆对话',
                    'setAuthorization': '设置百度千帆授权 [AUTH] 应用ID [APPID]',
                    'createConversation': '新建百度千帆对话ID',
                    'sendMessage': '发送百度千帆对话 [QUERY]'
                },
                'zh-tw': {
                    '百度千帆对话': '百度千帆對話',
                    'setAuthorization': '設置百度千帆授權 [AUTH] 應用ID [APPID]',
                    'createConversation': '新建百度千帆對話ID',
                    'sendMessage': '發送百度千帆對話 [QUERY]'
                }
            }
        };
    }

    setAuthorization(args, util) {
        // 验证Authorization格式 (Bearer token)
        if (args.AUTH && !args.AUTH.startsWith('Bearer ')) {
            this.authorization = '';
            this.appId = '';
            return '授权格式错误，应以Bearer 开头';
        }

        this.authorization = args.AUTH;
        this.appId = args.APPID;
        return '授权信息已设置';
    }

    createConversation(args, util) {
        if (!this.authorization || !this.appId) {
            return '错误: 请先设置授权信息';
        }

        return new Promise(resolve => {
            fetch(this.proxyUrl + 'https://qianfan.baidubce.com/v2/app/conversation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': this.authorization
                },
                body: JSON.stringify({ app_id: this.appId }),
                timeout: 10000 // 10秒超时
            }).then(response => {
                if (!response.ok) {
                    return response.json().then(errorData => {
                        resolve(`创建对话失败: HTTP ${response.status}${errorData?.error_msg ? ' - ' + errorData.error_msg : ''}`);
                    }).catch(() => {
                        resolve(`创建对话失败: HTTP ${response.status}`);
                    });
                }
                return response.json().then(data => {
                    this.conversationId = data.conversation_id;
                    resolve(this.conversationId || '创建对话失败');
                });
            }).catch(error => {
                console.error('创建对话失败:', error);
                resolve('创建对话失败');
            });
        });
    }

    sendMessage(args, util) {
        if (!this.authorization || !this.appId) {
            return '错误: 请先设置授权信息';
        }

        if (!this.conversationId) {
            return '错误: 请先创建对话ID';
        }

        if (!args.QUERY.trim()) {
            return '错误: 消息内容不能为空';
        }

        return new Promise(resolve => {
            fetch(this.proxyUrl + 'https://qianfan.baidubce.com/v2/app/conversation/runs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': this.authorization
                },
                body: JSON.stringify({
                    app_id: this.appId,
                    query: args.QUERY,
                    conversation_id: this.conversationId,
                    stream: false
                }),
                timeout: 15000 // 15秒超时
            }).then(response => {
                if (!response.ok) {
                    return response.json().then(errorData => {
                        resolve(`发送消息失败: HTTP ${response.status}${errorData?.error_msg ? ' - ' + errorData.error_msg : ''}`);
                    }).catch(() => {
                        resolve(`发送消息失败: HTTP ${response.status}`);
                    });
                }
                return response.json().then(data => {
                    // 解析返回结果，提取text内容
                    let resultText = '获取回答失败';
                    // if (data.content && data.content.length > 0) {
                    //     const textContent = data.content.find(item => item.content_type === 'text');
                    //     if (textContent && textContent.outputs && textContent.outputs.text) {
                    //         resultText = textContent.outputs.text;
                    //     } else if (data.answer) {
                    //         resultText = data.answer;
                    //     }
                    // }

                    resultText = data.answer;
                    resolve(resultText);
                });
            }).catch(error => {
                console.error('发送消息失败:', error);
                if (error.name === 'AbortError') {
                    resolve('发送消息超时，请重试');
                }
                resolve(`发送消息失败: ${error.message}`);
            });
        });
    }

    setProxyUrl(args) {
        this.proxyUrl = args.CORSURL;
        return '代理设置成功';
    }
}

// 导出扩展模块
module.exports = QianfanExtension;