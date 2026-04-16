const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
const timeMethod = require('../../utils/timeMethod')
Page({
	data: {
		id: 0,
		detail: {},
		isAuth: [],
		userid: '',
		title: '',
		baseurl: base.base.url,
		user: null,
		getUserType: true,
		username: wx.getStorageSync("nickname"),
		swiperList: [],
		sfshPopup: false,
		sfshIndex: 0,
		sfshOptions: ['待审核','通过','不通过'],
		// 收藏
		storeupFlag: 0,
		chatPopup: false,
		chatList: [],
		chatScrollTop: 0,
		chatForm: {
			content: ''
		},
		fpic: '',
		fname: '',
		fid: '',
		mpic: wx.getStorageSync('frontHeadportrait'),
		// 语音聊天
		recorderManager: null,
		isRecording: false,
		recordDuration: 0,
		recordTimer: null,
		playingAudioId: null,
		innerAudioContext: null,
		showSaveType: true,
		scrollTop: 0,
	},
	async onLoad(options) {
		if(options.id) {
			this.data.id = options.id
		}
		if(options.userid) {
			this.data.userid = options.userid
		}
		if(wx.getStorageSync('appToken')) {
			this.data.getUserType = false
			// 获取用户信息
			await api.get(`${wx.getStorageSync("nowTable")}/session`,{}).then((rs)=>{
				this.setData({
					user: rs.data
				})
			})
		}
		this.getDetail()
	},
	scrollTopClick(){
		wx.pageScrollTo({
			scrollTop: 0
		})
	},
	onPageScroll(e) {
		this.setData({
			scrollTop: e.scrollTop
		})
	},
	async onShow() {
		if(wx.getStorageSync('appToken')) {
			if(this.data.getUserType) {
				// 获取用户信息
				await api.get(`${wx.getStorageSync("nowTable")}/session`,{}).then((rs)=>{
					this.setData({
						user: rs.data
					})
				})
			}else {
				this.data.getUserType = true
			}
		}
		if(this.data.userid){
			this.setData({
				userid: this.data.userid,
				isAuth: utils.isAuth('minsuxinxi')
			})
		}else {
			this.setData({
				isAuth: utils.isAuthFront('minsuxinxi')
			})
		}
		let crossCleanType = wx.getStorageSync('crossCleanType')
		if(crossCleanType) {
			wx.removeStorageSync('crossCleanType')
			this.getDetail();
		}
	},
	getDetail(type=1) {
		api.get('minsuxinxi/detail/' + this.data.id, {}).then((res)=>{
			let reg=new RegExp('http://localhost:8080/lvyouminsu/upload','g')//g代表全部
			let reg2=new RegExp('<img','g')//g代表全部
			if(res.data.fangjianjianjie){
				res.data.fangjianjianjie = res.data.fangjianjianjie.replace(reg, this.data.baseurl + 'upload').replace(reg2,'<img style="width: 100%;"');
			}

			// 轮播图片
			let swiperList = res.data.tupian ? res.data.tupian.split(",") : [];
			
			//修改富文本的图片样式
			if(res.data.fangjianjianjie) {
				res.data.fangjianjianjie = res.data.fangjianjianjie.replace(/img src/gi,"img style=\"width:100%;\" src");
			}
			if(type==2){
				res.data.discussnum++
				api.post('minsuxinxi/update',res.data).then((rs2)=>{})
			}
			// 数据存储
			this.setData({
				detail: res.data,
				title: res.data.minsumingcheng,
				// 轮播
				swiperList: swiperList,
			})
			this.getStoreup();
		})
	},
	isJSON(str) {
		try {
			JSON.parse(str);
			return true;
		} catch (e) {
			return false;
		}
	},
	// 拨打电话
	callClick(e){
		let phone = e.currentTarget.dataset.phone
		wx.makePhoneCall({
			phoneNumber: phone
		})
	},
	linkOthers(e) {
		let url = e.currentTarget.dataset.url
		wx.navigateTo({
			url:"/auth/linkOthers/linkOthers?url=" + encodeURIComponent(url)
		});
	},
	// 跳转其他详情
	onDetailTap(e) {
		let item = e.currentTarget.dataset.item
		wx.setStorageSync("useridTag",this.data.userid);
		utils.jump(`./detail?id=${item.id}&userid=`+this.data.userid)
	},
	// 收藏
	async getStoreup() {
		if(!this.data.user){
			return false
		}
		let params = {
			page: 1,
			limit: 1,
			refid : this.data.id,
			tablename : 'minsuxinxi',
			userid: this.data.user.id,
			type: '1',
		}
		api.get('storeup/list', params).then((res)=>{
			this.setData({
				storeupFlag: res.data.list.length
			})
		})
	},
	// 收藏按钮
	async shoucang(){
		let that = this
		if(!this.data.user){
			utils.msg("请先登录")
			setTimeout(()=>{
				utils.jump('/auth/login/login')
			},1500)
			return false
		}
		let params = {
			page: 1,
			limit: 1,
			refid : that.data.detail.id,
			tablename : 'minsuxinxi',
			userid: that.data.user.id,
			type: '1',
		}
		await api.get('storeup/list', params).then((res)=>{
			if (res.data.list.length) {
				let storeupId = res.data.list[0].id;
				wx.showModal({
					title: '提示',
					content: '是否取消',
					success: async function(obj) {
						if (obj.confirm) {
							that.data.detail.storeupnum--
							api.post('minsuxinxi/update', that.data.detail).then((rs)=>{})
							api.post('storeup/delete', JSON.stringify([storeupId])).then((rs2)=>{})
							utils.msg('取消成功');
							that.getStoreup();
							that.setData({
								detail: that.data.detail
							})
						}
					}
				});
				return;
			}else {
				wx.showModal({
					title: '提示',
					content: '是否收藏',
					success: async function(obj) {
						if (obj.confirm) {
							api.post('storeup/add', {
								userid: that.data.user.id,
								name: that.data.detail.minsumingcheng,
								picture: that.data.swiperList[0],
								refid: that.data.detail.id,
								tablename: 'minsuxinxi',
								type: '1'
							}).then((rs)=>{
								that.data.detail.storeupnum++
								api.post('minsuxinxi/update', that.data.detail).then((rs)=>{})
								utils.msg('收藏成功')
								that.getStoreup();
								that.setData({
									detail: that.data.detail
								})
							})
						}
					}
				});
			}
		})
	},
	// 跨表
	async onAcrossTap(e){
		let tableName = e.currentTarget.dataset.tableName
		let crossOptAudit = e.currentTarget.dataset.crossOptAudit
		let crossOptPay = e.currentTarget.dataset.crossOptPay
		let statusColumnName = e.currentTarget.dataset.statusColumnName
		let tips = e.currentTarget.dataset.tips
		let statusColumnValue = e.currentTarget.dataset.statusColumnValue
		let that = this
		if(!this.data.user){
			utils.msg("请先登录")
			setTimeout(()=>{
				utils.jump('/auth/login/login')
			},1500)
			return false
		}
		if(crossOptAudit=='是'&&this.data.detail.sfsh!='是') {
			utils.msg("请审核通过后再操作");
			return
		}
		wx.setStorageSync('crossTable','minsuxinxi');
		wx.setStorageSync(`crossObj`, this.data.detail);
		wx.setStorageSync(`statusColumnName`, statusColumnName);
		wx.setStorageSync(`statusColumnValue`, statusColumnValue);
		wx.setStorageSync(`tips`, tips);
		if(statusColumnName!=''&&!statusColumnName.startsWith("[")) {
			var obj = wx.getStorageSync('crossObj');
			for (var o in obj){
				if(o==statusColumnName && obj[o]==statusColumnValue){
					utils.msg(tips);
					return
				}
			}
		}
		utils.jump(`../${tableName}/add-or-update?cross=true`);
	},
	getSecondToDate() {
		var time = this.data.count;
		if (null != time && "" != time) {
			if (time > 60 && time < 60 * 60) {
				time =
					parseInt(time / 60.0) +
					"分钟" +
					parseInt((parseFloat(time / 60.0) - parseInt(time / 60.0)) * 60) +
					"秒";
			} else if (time >= 60 * 60 && time < 60 * 60 * 24) {
				time =
					parseInt(time / 3600.0) +
					"小时" +
					parseInt(
						(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
					) +
					"分钟" +
					parseInt(
						(parseFloat(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							) -
							parseInt(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							)) *
						60
					) +
					"秒";
			} else if (time >= 60 * 60 * 24) {
				time =
					parseInt(time / 3600.0 / 24) +
					"天" +
					parseInt(
						(parseFloat(time / 3600.0 / 24) - parseInt(time / 3600.0 / 24)) *
						24
					) +
					"小时" +
					parseInt(
						(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
					) +
					"分钟" +
					parseInt(
						(parseFloat(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							) -
							parseInt(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							)) *
						60
					) +
					"秒";
			} else {
				time = parseInt(time) + "秒";
			}
		}
		return time;
	},
	imgView(e) {
		let url = e.currentTarget.dataset.url
		let arr = []
		for(let x in this.data.swiperList){
			arr.push(this.data.swiperList[x].substr(0,4)=='http'?this.data.swiperList[x]:this.data.baseurl + this.data.swiperList[x])
		}
		wx.previewImage({
			current: url,
			urls: arr
		})
	},
	// 下载
	download(e){
		let url = e.currentTarget.dataset.url
		if(!url){
			return false
		}
		let that = this;
		url=that.data.baseurl +  url;
		wx.downloadFile({
			url: url,
			success: (res) => {
				if (res.statusCode === 200) {
					utils.msg('下载成功');
					wx.saveFile({
						tempFilePath: res.tempFilePath, //临时路径
						success: function(obj) {
							wx.showToast({
								icon: 'success',
								mask: true,
								title: '下载成功' , 
								duration: 2000,
							});
							setTimeout(() => {
								var filePath = obj.savedFilePath;
								wx.openDocument({ //新开页面打开文档，支持格式：doc, xls, ppt, pdf, docx, xlsx, pptx。
									filePath: filePath,
									showMenu: true,
									success: function(res) {
									}
								});
							}, 2000)
						}
					});
				}
			}
		});
	},
	onSHTap() {
		if(this.data.detail.sfsh=='是'||this.data.detail.sfsh=='否') {
			utils.msg('已审核完成');
			return;
		}
		this.setData({
			sfshPopup: true
		})
	},
	// 完成审核
	async onFinishTap() {
		if(!this.data.detail.sfsh){
			utils.msg('请选择审核状态');
			return
		}
		if(!this.data.detail.shhf){
			utils.msg('请填写审核回复');
			return
		}
		if(this.data.detail.sfsh=="通过"){
			this.data.detail.sfsh = '是'
		}
		if(this.data.detail.sfsh=="不通过"){
			this.data.detail.sfsh = '否'
		}
		if(this.data.detail.sfsh=="待审核"){
			this.data.detail.sfsh = '待审核'
		}
		await api.post('minsuxinxi/update',this.data.detail).then(async res=>{
		})
		utils.msg('审核成功');
		this.setData({
			detail: this.data.detail,
			sfshPopup: false
		})
	},
	// 关闭窗口
	onCloseWinTap() {
		this.setData({
			sfshPopup: false
		})
	},
	sfshChange(e){
		this.setData({
			[`detail.sfsh`]: this.data.sfshOptions[e.detail.value],
			sfshIndex: e.detail.value
		})
	},
	shhfKeyInput(e){
		this.data.detail.shhf = e.detail.value
	},

			
	async chatClick() {
		let that = this
		if(!this.data.user){
			utils.msg("请先登录")
			setTimeout(()=>{
				utils.jump('/auth/login/login')
			},1500)
			return false
		}
		let user = wx.getStorageSync("appUserid")?JSON.parse(wx.getStorageSync('userSession')):{}
		if(this.data.detail.shangjiazhanghao == user.shangjiazhanghao){
			utils.msg('不能给自己发信息！');
			return false
		}
		api.get('shangjia/query',{
			shangjiazhanghao: this.data.detail.shangjiazhanghao
		}).then(res=>{
			this.data.fid = res.data.id
			this.data.fname = res.data.shangjiazhanghao
			if (res.data.touxiang) {
				this.data.fpic = res.data.touxiang.split(',')[0]
			} else if (res.data.headportrait) {
				this.data.fpic = res.data.headportrait.split(',')[0]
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
			this.getChatList()
			wx.connectSocket({
				url: 'ws' + this.data.baseurl.split('http')[1] + '/ws?user_id=' + wx.getStorageSync("appUserid") + '&to_id=' + this.data.fid
			})
			wx.onSocketMessage((res)=> {
				this.getChatList()
			})
			this.setData({
				fid: this.data.fid,
				fname: this.data.fname,
				fpic: this.data.fpic,
				chatPopup: true
			})
		})
	},
	async saveGood(){
		this.data.showSaveType = false
		let that = this;
		api.get('friend/page',{
			uid: that.data.user.id,
			fid: that.data.fid,
		}).then(async res=>{
			if(!res.data.list.length){
				await api.post('friend/add',{
					uid: that.data.user.id,
					fid: that.data.fid,
					name: that.data.fname,
					picture: that.data.fpic,
					type: 2,
					tablename:  'shangjia' ,
				}).then(rs=>{})
				await api.post('friend/add',{
					fid: that.data.user.id,
					uid: that.data.fid,
					name: wx.getStorageSync("nickname"),
					picture: that.data.mpic,
					type: 2,
					tablename: wx.getStorageSync("nowTable")
				}).then(rs=>{})
			}
		})
		await api.post('chatmessage/add',{
			uid: that.data.user.id,
			fid: that.data.fid,
			content: that.data.swiperList[0],
			format: 2
		}).then(rs2=>{})
		that.data.chatForm = {
			content: ''
		}
		wx.sendSocketMessage({
			data: that.swiperList[0]
		})
		that.getChatList()
	},
	chatKeyInput(e) {
		this.setData({
			[`chatForm.content`]: e.detail.value
		})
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
	async getChatList() {
		this.data.chatScrollTop = 0
		api.get('chatmessage/mlist',{
			page: 1,
			limit: 1000,
			uid: this.data.user.id,
			fid: this.data.fid
		}).then(res=>{
			this.data.chatList = this.formatMessages(res.data.list)
			this.setData({
				chatList: this.data.chatList
			})
			setTimeout(() => {
				this.data.chatScrollTop = 1000000
				this.setData({
				chatScrollTop: this.data.chatScrollTop
				})
			}, 100)
		})
	},
	clearChat(e) {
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
		this.setData({
			chatPopup: false
		})
	},
	preViewImg(img){
		wx.previewImage({
			urls: [img],
			current:img
		})
	},
	async uploadSuccess() {
		let that = this;
		await api.upload('image').then(async obj=>{
			await api.get('friend/page',{
				uid: that.data.user.id,
				fid: that.data.fid,
			}).then(async res=>{
				if(!res.data.list.length){
					await api.post('friend/add',{
						uid: that.data.user.id,
						fid: that.data.fid,
						name: that.data.fname,
						picture: that.data.fpic,
						type: 2,
						tablename:  'shangjia' ,
					}).then(rs=>{})
					await api.post('friend/add',{
						fid: that.data.user.id,
						uid: that.data.fid,
						name: wx.getStorageSync("nickname"),
						picture: that.data.mpic,
						type: 2,
						tablename: wx.getStorageSync("nowTable")
					}).then(rs=>{})
				}
				await api.post('chatmessage/add',{
					uid: that.data.user.id,
					fid: that.data.fid,
					content: 'upload/' + obj.file,
					format: 2
				}).then(rs2=>{
					that.setData({
						[`chatForm.content`]: ''
					})
					wx.sendSocketMessage({
						data: 'upload/' + obj.file
					})
					that.getChatList()
				})
				
			})
		})
	},
	async uploadSuccess2() {
		let that = this;
		await api.upload('video').then(async obj=>{
			await api.get('friend/page',{
				uid: that.data.user.id,
				fid: that.data.fid,
			}).then(async res=>{
				if(!res.data.list.length){
					await api.post('friend/add',{
						uid: that.data.user.id,
						fid: that.data.fid,
						name: that.data.fname,
						picture: that.data.fpic,
						type: 2,
						tablename:  'shangjia' ,
					}).then(rs=>{})
					await api.post('friend/add',{
						fid: that.data.user.id,
						uid: that.data.fid,
						name: wx.getStorageSync("nickname"),
						picture: that.data.mpic,
						type: 2,
						tablename: wx.getStorageSync("nowTable")
					}).then(rs=>{})
				}
				await api.post('chatmessage/add',{
					uid: that.data.user.id,
					fid: that.data.fid,
					content: 'upload/' + obj.file,
					format: 3
				}).then(rs2=>{
					that.setData({
						[`chatForm.content`]: ''
					})
					wx.sendSocketMessage({
						data: 'upload/' + obj.file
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
	async addChat() {
		await api.get('friend/page',{
			uid: this.data.user.id,
			fid: this.data.fid,
		}).then(async res=>{
			if(!res.data.list.length){
				await api.post('friend/add',{
					uid: this.data.user.id,
					fid: this.data.fid,
					name: this.data.fname,
					picture: this.data.fpic,
					type: 2,
					tablename:  'shangjia' ,
				}).then(rs=>{})
				await api.post('friend/add',{
					fid: this.data.user.id,
					uid: this.data.fid,
					name: wx.getStorageSync("nickname"),
					picture: this.data.mpic,
					type: 2,
					tablename: wx.getStorageSync("nowTable")
				}).then(rs=>{})
			}
			await api.post('chatmessage/add',{
				uid: this.data.user.id,
				fid: this.data.fid,
				content: this.data.chatForm.content,
				format: 1
			}).then(rs2=>{
				wx.sendSocketMessage({
					data: 'upload/' + this.data.chatForm.content
				})
				this.setData({
					[`chatForm.content`]: ''
				})
				this.getChatList()
			})
			
		})
	},
})