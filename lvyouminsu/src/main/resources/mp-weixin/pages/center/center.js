const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
const timeMethod = require('../../utils/timeMethod')
Page({
	data: {
		baseurl: base.base.url,
		tableName: '',
		user: {},
		role: '',
		menuList: [],
		recommendList: [],
		recommendTable: '',
		recommendTitle: '',
		recommendPicture: '',
		showType: false,
		// 聊天
		recordPopup: false,
		friendPopup: false,
		chatPopup: false,
		redNum: 0,
		recordList: [],
		nowfid: 0,
		nowfpic: '',
		nowname: '',
		nowtablename: '',
		chatList: [],
		chatScrollTop: 0,
		chatForm: {
			content: ''
		},
		hasChatList: [
			'yonghu',
		],
		hasChatType: false,
		friendList: [],
		mypic:'',
		// 语音聊天
		recorderManager: null,
		isRecording: false,
		recordDuration: 0,
		recordTimer: null,
		playingAudioId: null,
		innerAudioContext: null,
		passwordForm: {
			mima: '',
			newmima: '',
			newmima1: '',
		},
		updatePasswords: false,
		meMenuColor: '#03b882,#32c8da,#75b2fd,#fee232,#f56c6c,#356c6c,#351c6c,#f093a9,#a7c23a,#104eff,#10441f,#a21233,#503319'.split(','),
	},
	onLoad() {
		let meMenuColor = this.data.meMenuColor.sort(()=> {
			return (0.5-Math.random());
		});
		this.setData({
			meMenuColor: meMenuColor
		})
	},
	onShow() {
		if(wx.getStorageSync('appToken')) {
			let menus = menu.list();
			this.setData({
				role: wx.getStorageSync("appRole"),
				menuList: menus,
				mypic: wx.getStorageSync('frontHeadportrait'),
				hasChatType: this.changeHasChat(),
			})
			this.getSession()
			if(this.changeHasChat()) {
				this.getRecordList2()
			}
			wx.removeStorageSync("useridTag");
		}
	},
	// 用户信息
	userinfoClick() {
		utils.jump('/auth/user-info/user-info')
	},
	loginClick() {
		utils.jump('/auth/login/login')
	},
	onPageTap(e) {
		wx.setStorageSync("useridTag",1);
		let url = e.currentTarget.dataset.url;
		utils.jump(url)
	},
	async getSession(){
		let table = wx.getStorageSync("nowTable");
		api.get(`${table}/session`,{}).then((res)=>{
			this.setData({
				tableName: table,
				user: res.data
			})
			this.getStoreup()
		})
		
	},
	async getStoreup(){
		if(!this.data.user||!this.data.user.id){
			return false
		}
		await api.get('storeup/page', {userid: this.data.user.id, type: 1}).then(rs=>{
			this.setData({
				[`user.storenum`]: Number(rs.data.total)
			})
		})
	},

	async getRecommendList(){
		let params = {
			page: 1,
			limit: 4,
		}
		let url = 'minsuxinxi/autoSort';
		if(wx.getStorageSync("appUserid")) {
			url = 'minsuxinxi/autoSort2'
		}
		api.get(url, params).then((res)=>{
			this.setData({
				recommendList: res.data.list,
				recommendTable: 'minsuxinxi',
				recommendTitle: 'minsumingcheng',
				recommendPicture: 'tupian',
			})
		})
	},
	recommendDetail(e) {
		let id = e.currentTarget.dataset.id;
		utils.jump(`../${this.data.recommendTable}/detail?id=${id}`)
		
	},

	formatMessages(messages) {
		let lastTime = null;
		messages.forEach((message, index) => {
			const currentTime = new Date(message.addtime).getTime();
			if (lastTime !== null) {
				const timeDiff = (currentTime - lastTime) / 1000 / 60; // 转换为分钟
				if (timeDiff < 3) {
					message.addtime = ''; // 如果小于3分钟，不显示时间
				}else {
					message.addtime = this.timeFormat(message.addtime)
				}
			}
			lastTime = currentTime;
		});
		return messages;
	},
	timeFormat(time) {
		const Time = timeMethod.getTime(time).split("T");
		//当前消息日期属于周
		const week = timeMethod.getDateToWeek(time);
		//当前日期0时
		const nti = timeMethod.setTimeZero(timeMethod.getNowTime());
		//消息日期当天0时
		const mnti = timeMethod.setTimeZero(timeMethod.getTime(time));
		//计算日期差值
		const diffDate = timeMethod.calculateTime(nti, mnti);
		//本周一日期0时 （后面+1是去除当天时间）
		const fwnti = timeMethod.setTimeZero(timeMethod.countDateStr(-timeMethod.getDateToWeek(timeMethod
			.getNowTime()).weekID + 1));
		//计算周日期差值
		const diffWeek = timeMethod.calculateTime(mnti, fwnti);
	
		if (diffDate === 0) { //消息发送日期减去当天日期如果等于0则是当天时间
			return Time[1].slice(0, 5);
		} else if (diffDate < 172800000) { //当前日期减去消息发送日期小于2天（172800000ms）则是昨天-  一天最大差值前天凌晨00:00:00到今天晚上23:59:59
			return "昨天 " + Time[1].slice(0, 5);
		} else if (diffWeek >= 0) { //消息日期减去本周一日期大于0则是本周
			return week.weekName;
		} else { //其他时间则是日期
			return Time[0].slice(5, 10);
		}
	},
	changeHasChat(){
		let table = wx.getStorageSync("nowTable")
		for(let x in this.data.hasChatList){
			if(this.data.hasChatList[x]==table){
				return true
			}
		}
		return false
	},
	async getRecordList() {
		api.get('friend/page2',{
			uid: wx.getStorageSync("appUserid"),
			type: 2
		}).then((res)=>{
			res.data.list = res.data.list.map(item=>{
				item.content = item.content.split('/').length&&item.content.split('/')[0]=='upload'?'[多媒体]':item.content
				return item
			})
			this.setData({
				recordList: res.data.list
			})
			if(this.data.showTitle!='recordList'){
				this.setData({
					recordPopup: true
				})
			}
		})
	},
	closeRecord() {
		this.setData({
			recordPopup: false
		})
	},
	async getRecordList2() {
		api.get('friend/page2',{
			uid: wx.getStorageSync("appUserid"),
			type: 2
		}).then((res)=>{
			let num = 0
			for(let x in res.data.list) {
				num += Number(res.data.list[x].notreadnum)
			}
			this.setData({
				redNum: num
			})
		})
	},
	async chatClick(e) {
		let item = e.currentTarget.dataset.item
		if (item.type == 0) {
			return false
		}
		// 初始化录音管理器
		this.data.recorderManager = wx.getRecorderManager();
		this.data.recorderManager.onStart(() => {
			this.setData({
				isRecording: true,
				recordDuration: 0
			});
			// 开始计时
			this.data.recordTimer = setInterval(() => {
				this.setData({
					recordDuration: this.data.recordDuration + 1
				});
			}, 1000);
		});
		this.data.recorderManager.onStop((res) => {
			clearInterval(this.data.recordTimer);
			this.setData({
				isRecording: false
			});
			if (res.tempFilePath) {
				this.uploadVoice(res.tempFilePath, res.duration);
			}
		});
		this.data.recorderManager.onError((err) => {
			clearInterval(this.data.recordTimer);
			this.setData({
				isRecording: false
			});
			wx.showToast({
				title: '录音失败',
				icon: 'none',
				duration: 2000
			});
		});
		// 初始化音频播放器
		this.data.innerAudioContext = wx.createInnerAudioContext();
		this.data.innerAudioContext.onEnded(() => {
			this.setData({
				playingAudioId: null
			});
		});
		this.data.innerAudioContext.onError((err) => {
			this.setData({
				playingAudioId: null
			});
			wx.showToast({
				title: '播放失败',
				icon: 'none',
				duration: 2000
			});
		});
		this.data.nowfid = item.fid
		this.data.nowfpic = item.picture
		this.data.nowname = item.name
		this.data.nowtablename = item.tablename
		await this.getChatList()
		wx.connectSocket({
			url: 'ws' + this.data.baseurl.split('http')[1] + '/ws?user_id=' + wx.getStorageSync("appUserid") + '&to_id=' + this.data.nowfid
		})
		wx.onSocketMessage((res)=> {
			this.getChatList()
		})
		this.setData({
			chatPopup: true
		})
	},
	async delChat(e) {
		let item = e.currentTarget.dataset.item
		let that = this
		wx.showModal({
			title: '提示',
			content: '是否删除此聊天记录？',
			success: async function(obj) {
				if (obj.confirm) {
					let arr = []
					let brr = []
					await api.get('chatmessage/list',{
						page: 1,limit: 10000,uid: Number(wx.getStorageSync('appUserid')),fid: item.fid
					}).then(async (res)=>{
						if(res.data.list.length){
							for(let x in res.data.list){
								arr.push(res.data.list[x].id)
							}
						}
					})
					await api.get('chatmessage/list',{
						page: 1,limit: 10000,uid: item.fid,fid: Number(wx.getStorageSync('appUserid'))
					}).then(async(res2)=>{
						if(res2.data.list.length){
							for(let x in res2.data.list){
								arr.push(res2.data.list[x].id)
							}
						}
					})
					if(arr.length){
						await api.post('chatmessage/delete',JSON.stringify(arr)).then((res3)=>{})
					}
					await api.get('friend/list',{
						page: 1,limit: 10000,uid: Number(wx.getStorageSync('appUserid')),fid: item.fid
					}).then(async (rs)=>{
						if(rs.data.list.length){
							for(let x in rs.data.list){
								brr.push(rs.data.list[x].id)
							}
						}
					})
					await api.get('friend/list',{
						page: 1,limit: 10000,uid: item.fid,fid: Number(wx.getStorageSync('appUserid'))
					}).then(async(rs2)=>{
						if(rs2.data.list.length){
							for(let x in rs2.data.list){
								brr.push(rs2.data.list[x].id)
							}
						}
					})
					if(brr.length){
						await api.post('friend/delete',JSON.stringify(brr)).then((rs3)=>{})
					}
					utils.msg('操作成功');
					that.getRecordList(0)
				}
			}
		})
	},
	async getChatList() {
		this.data.chatScrollTop = 0
		api.get('chatmessage/mlist',{
			page: 1,
			limit: 1000,
			uid: this.data.user.id,
			fid: this.data.nowfid
		}).then(res=>{
			this.setData({
				chatList: this.formatMessages(res.data.list)
			})	
			setTimeout(() => {
				this.setData({
					chatScrollTop: 1000000
				})
			}, 100)
		})
	},
	preViewImg(img){
		wx.previewImage({
			urls: [img],
			current: img
		})
	},
	clearChat() {
		// 页面卸载时清理资源
		if (this.data.recordTimer) {
			clearInterval(this.data.recordTimer);
		}
		if (this.data.recorderManager) {
			this.data.recorderManager.stop();
		}
		if (this.data.innerAudioContext) {
			this.data.innerAudioContext.stop();
			this.data.innerAudioContext.destroy();
		}
		wx.closeSocket()
		this.getRecordList(0)
		this.getRecordList2()
		this.closeChat()
	},
	closeChat(){
		this.setData({
			chatPopup: false 
		})
	},
	async uploadSuccess() {
		let that = this;
		await api.upload('image').then(async (res)=>{
			await api.get('friend/page',{
				uid: that.data.user.id,
				fid: that.data.nowfid,
				type: 2
			}).then(async(rs)=>{
				if(!rs.data.list.length) {
					await api.post('friend/add',{
						uid: that.data.user.id,
						fid: that.data.nowfid,
						name: that.data.nowname,
						picture: that.data.nowfpic,
						type: 2,
						tablename: that.data.nowtablename
					}).then((rs2)=>{})
					await api.post('friend/add',{
						fid: that.data.user.id,
						uid: that.data.nowfid,
						name: wx.getStorageSync("nickname"),
						picture: that.data.mypic,
						type: 2,
						tablename: wx.getStorageSync("nowTable")
					}).then((rs2)=>{})
				}
				await api.post('chatmessage/add',{
					uid: that.data.user.id,
					fid: that.data.nowfid,
					content: 'upload/' + res.file,
					format: 2
				}).then((rs3)=>{
					wx.sendSocketMessage({
						data: 'upload/' + res.file
					})
					that.setData({
						[`chatForm.content`]: ''
					})
					that.getChatList()
				})
			})
		})
	},
	async uploadSuccess2() {
		let that = this;
		await api.upload('video').then(async (res)=>{
			await api.get('friend/page',{
				uid: that.data.user.id,
				fid: that.data.nowfid,
				type: 2
			}).then(async(rs)=>{
				if(!rs.data.list.length) {
					await api.post('friend/add',{
						uid: that.data.user.id,
						fid: that.data.nowfid,
						name: that.data.nowname,
						picture: that.data.nowfpic,
						type: 2,
						tablename: that.data.nowtablename
					}).then((rs2)=>{})
					await api.post('friend/add',{
						fid: that.data.user.id,
						uid: that.data.nowfid,
						name: wx.getStorageSync("nickname"),
						picture: that.data.mypic,
						type: 2,
						tablename: wx.getStorageSync("nowTable")
					}).then((rs2)=>{})
				}
				await api.post('chatmessage/add',{
					uid: that.data.user.id,
					fid: that.data.nowfid,
					content: 'upload/' + res.file,
					format: 3
				}).then((rs3)=>{
					wx.sendSocketMessage({
						data: 'upload/' + res.file
					})
					that.setData({
						[`chatForm.content`]: ''
					})
					that.getChatList()
				})
			})
		})
	},
	// 语音聊天功能
	startRecord() {
		// 请求录音权限
		wx.authorize({
			scope: 'scope.record',
			success: () => {
				// 开始录音
				this.data.recorderManager.start({
					duration: 60000, // 最长录音时间60秒
					sampleRate: 16000,
					numberOfChannels: 1,
					encodeBitRate: 96000,
					format: 'mp3',
					frameSize: 50
				});
			},
			fail: () => {
				wx.showModal({
					title: '提示',
					content: '需要录音权限才能使用语音功能',
					showCancel: false
				});
			}
		});
	},
	stopRecord() {
		if (this.data.isRecording) {
			this.data.recorderManager.stop();
		}
	},
	cancelRecord() {
		if (this.data.isRecording) {
			this.data.recorderManager.stop();
			clearInterval(this.data.recordTimer);
			this.setData({
				isRecording: false,
				recordDuration: 0
			});
		}
	},
	// 上传语音文件
	async uploadVoice(tempFilePath) {
		let that = this;
		wx.showLoading({
			title: '上传中...',
			mask: true
		});
		
		// 上传音频文件
		wx.uploadFile({
			url: `${this.data.baseurl}file/upload`,
			filePath: tempFilePath,
			name: 'file',
			header: {
				'Token': wx.getStorageSync("appToken")
			},
			success: async (uploadRes) => {
				wx.hideLoading();
				let result = JSON.parse(uploadRes.data);
				if (result.code == 0) {
					// 检查好友关系
					await api.get('friend/page', {
						uid: that.data.user.id,
						fid: that.data.nowfid,
						type: 2
					}).then(async (rs) => {
						if (!rs.data.list.length) {
							await api.post('friend/add', {
								uid: that.data.user.id,
								fid: that.data.nowfid,
								name: that.data.nowname,
								picture: that.data.nowfpic,
								type: 2,
								tablename: that.data.nowtablename
							}).then((rs2) => {});
							await api.post('friend/add', {
								fid: that.data.user.id,
								uid: that.data.nowfid,
								name: wx.getStorageSync("nickname"),
								picture: that.data.mypic,
								type: 2,
								tablename: wx.getStorageSync("nowTable")
							}).then((rs2) => {});
						}
						// 发送语音消息
						await api.post('chatmessage/add', {
							uid: that.data.user.id,
							fid: that.data.nowfid,
							content: 'upload/' + result.file,
							format: 5,
						}).then((rs3) => {
							wx.sendSocketMessage({
								data: 'upload/' + result.file
							});
							that.getChatList();
						});
					});
				} else {
					wx.showToast({
						title: result.msg || '上传失败',
						icon: 'none',
						duration: 2000
					});
				}
			},
			fail: (err) => {
				wx.hideLoading();
				wx.showToast({
					title: '上传失败',
					icon: 'none',
					duration: 2000
				});
			}
		});
	},
	// 播放语音
	playVoice(e) {
		const audioUrl = e.currentTarget.dataset.url;
		const audioId = e.currentTarget.dataset.id;
		const innerAudioContext = this.data.innerAudioContext;
		
		// 如果正在播放同一个音频，则停止
		if (this.data.playingAudioId === audioId) {
			innerAudioContext.stop();
			this.setData({
				playingAudioId: null
			});
			return;
		}
		
		// 停止之前的播放
		innerAudioContext.stop();
		
		// 设置音频源并播放
		innerAudioContext.src = audioUrl;
		innerAudioContext.play();
		
		this.setData({
			playingAudioId: audioId
		});
	},
	chatKeyInput(e){
		this.setData({
			[`chatForm.content`]: e.detail.value
		})
	},
	async addChat() {
		await api.get('friend/page',{
			uid: wx.getStorageSync("appUserid"),
			fid: this.data.nowfid,
			type: 2
		}).then(async(rs)=>{
			if(!rs.data.list.length) {
				await api.post('friend/add',{
					uid: wx.getStorageSync("appUserid"),
					fid: this.data.nowfid,
					name: this.data.nowname,
					picture: this.data.nowfpic,
					type: 2,
					tablename: this.data.nowtablename
				}).then((rs2)=>{})
				await api.post('friend/add',{
					fid: wx.getStorageSync("appUserid"),
					uid: this.data.nowfid,
					name: wx.getStorageSync("nickname"),
					picture: this.data.mypic,
					type: 2,
					tablename: wx.getStorageSync("nowTable")
				}).then((rs2)=>{})
			}
			await api.post('chatmessage/add',{
				uid: wx.getStorageSync("appUserid"),
				fid: this.data.nowfid,
				content: this.data.chatForm.content,
				format: 1
			}).then((rs3)=>{
				wx.sendSocketMessage({
					data: this.data.chatForm.content
				})
				this.setData({
					[`chatForm.content`]: ''
				})
				this.getChatList()
			})
		})
	},
	passwordShow() {
		let passwordForm = {
			mima: '',
			newmima: '',
			newmima1: '',
		}
		this.setData({
			passwordForm: passwordForm
		})
		this.setData({
			passwordForm: passwordForm,
			updatePasswords: true
		})
	},
	passwordClose() {
		this.setData({
			updatePasswords: false
		})
	},
	psdKeyInput(e){
		this.data.passwordForm[e.target.dataset.name] = e.detail.value
	},
	async updatePassword() {
		if (this.data.passwordForm.mima == ''){
			utils.msg('原密码不能为空')
			return false
		}
		if (this.data.passwordForm.newmima == ''){
			utils.msg('新密码不能为空')
			return false
		}
		if (this.data.passwordForm.newmima1 == ''){
			utils.msg('确认密码不能为空')
			return false
		}
		let password = ''
		if (this.data.user.mima) {
			password = this.data.user.mima;
		} else if (this.data.user.password) {
			password = this.data.user.password;
		}
		if (this.data.tableName == 'yonghu') {
		}
		let newpassword = this.data.passwordForm.mima
		if(password != newpassword){
			utils.msg('原密码不正确')
			return false
		}
		if (this.data.passwordForm.newmima != this.data.passwordForm.newmima1){
			utils.msg('两次密码不一致')
			return false
		}
		if (this.data.passwordForm.mima == this.data.passwordForm.newmima){
			utils.msg('新密码与原密码相同！')
			return false
		}
		this.data.user.password = this.data.passwordForm.newmima
		this.data.user.mima = this.data.passwordForm.newmima
		api.post(`${this.data.tableName}/update`,this.data.user).then((rs)=>{
			utils.msg('修改密码成功,下次登录系统生效')
			this.getSession()
			this.setData({
				updatePasswords: false
			})
		})
	},
})