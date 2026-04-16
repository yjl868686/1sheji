const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
Page({
	data: {
		baseurl: base.base.url,
		detail: {},
		id: '',
		collectType: false,
		collectForm: {},
		allList: [],
		currentIndex: 0,
	},
	onLoad(options) {
		this.data.id = options.id
		this.getInfo()
	},
	async getInfo(){
		api.get(`news/detail/${this.data.id}`).then(res=>{
			res.data.content = res.data.content.replace(/<img/g,'<img style="width: 100%;"');
			api.get('news/list', {page:1,limit:100,sort:'addtime',order:'desc'}).then(rs=>{
				let currentIndex = 0
				for(let x in rs.data.list){
					if(rs.data.list[x].id == this.data.id){
						currentIndex = Number(x)
						break
					}
				}
				this.setData({
					detail: res.data,
					currentIndex: currentIndex,
					allList: rs.data.list
				})
			})
			
			wx.pageScrollTo({
				scrollTop: 0,
				duration: 100,
			})
			this.getCollect()
		})
	},
	// 上一篇
	prepDetailClick(){
		if(this.data.currentIndex == 0){
			utils.msg('已经是第一篇了')
			return false
		}
		this.data.currentIndex--
		this.data.id = this.data.allList[this.data.currentIndex].id
		this.getInfo()
	},
	// 下一篇
	nextDetailClick(){
		if(this.data.currentIndex == this.data.allList.length - 1){
			utils.msg('已经是最后一篇了')
			return false
		}
		this.data.currentIndex++
		this.data.id = this.data.allList[this.data.currentIndex].id
		this.getInfo()
	},
	toDetail(e){
		let id = e.currentTarget.dataset.id
		this.data.id = id
		this.getInfo()
	},
	// 获取收藏状态
	async getCollect() {
		api.get('storeup/list', {
			page: 1,
			limit: 1,
			type: '1',
			userid: wx.getStorageSync('appUserid'),
			refid: this.data.id,
			tablename: 'news'
		}).then(res=>{
			if (res.data.list.length) {
				this.setData({
					collectType: true,
					collectForm: res.data.list[0]
				})
			} else {
				this.setData({
					collectType: false,
					collectForm: {}
				})
			}
		})
	},
	// 收藏按钮
	async collectClick() {
		let that = this
		if (this.data.collectType) {
			wx.showModal({
				title: '提示',
				content: '是否取消收藏？',
				async success(obj) {
					if (obj.confirm) {
						await api.post('storeup/delete', JSON.stringify([that.data.collectForm.id])).then(async rs=>{
							that.data.detail.storeupnum--
							await api.post('news/update', that.data.detail).then(rs2=>{
								that.setData({
									[`detail.storeupnum`]: that.data.detail.storeupnum
								})
								utils.msg('取消成功')
								that.getCollect()
							})
						})
					}
				}
			})
		} else {
			await api.post('storeup/add', {
				userid: wx.getStorageSync('appUserid'),
				refid: this.data.id,
				type: '1',
				name: this.data.detail.title,
				picture: this.data.detail.picture,
				tablename: 'news',
			}).then(async res=>{
				this.data.detail.storeupnum++
				api.post('news/update', this.data.detail).then(rs2=>{
					this.setData({
						[`detail.storeupnum`]: this.data.detail.storeupnum
					})
					utils.msg('收藏成功')
					this.getCollect()
				})
			})
		}
	},
})