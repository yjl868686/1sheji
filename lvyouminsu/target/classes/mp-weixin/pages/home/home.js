const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
Page({
	data: {
		baseurl: base.base.url,
		//轮播
		swiperList: [],
		startX: 0,
		prevNumList4: '',
		numList4: 0,
		timerList4: null,
		flagList4: false,
		navigationActive: {"width":"16rpx","margin":"0 4rpx","borderRadius":"100%","background":"#23baf7","height":"16rpx"},
		navigationDefault: {"width":"16rpx","margin":"0 4rpx","borderRadius":"100%","background":"#fff","height":"16rpx"},
		menuList: [],
		role: '',
		user: {},
		tableName:'',
		minsuxinxilist: [],
		news: [],
		scrollTop: 0,
		menuColor: '#1ccb96,#85e8a9,#03b882,#a8cc70,#6388fa,#ffbd65,#0fd38c,#52c9e1,#6388fa,#ffbd65,#0fd38c,#52c9e1'.split(','),
	},
	onPageScroll(e) {
		this.setData({
			scrollTop: e.scrollTop
		})
	},
	onLoad() {
		this.data.menuColor = this.data.menuColor.sort(()=> {
			return (0.5-Math.random());
		});
		this.setData({
			menuColor: this.data.menuColor
		})
	},
	onShow() {
		let swiperMenuList = []
		let role = wx.getStorageSync("appRole");
		let table = wx.getStorageSync("nowTable");
		let user;
		if(table) {
			api.get(`${table}/session`,{}).then((res)=>{
				user = res.data
			})
			
		}
		let menus = menu.list();
		let menuList = menus;
		if (this.data.timerList4&&this.data.timerList4!=null) clearInterval(this.data.timerList4)
		let swiperList = []
		api.get('config/list',{type: 1,limit: 100}).then((res)=>{
			if(res.code==0) {
				for (let item of res.data.list) {
					if (item.name.indexOf('picture') >= 0 && item.value && item.value!="" && item.value!=null ) {
						swiperList.push({
							img: item.value,
							title: item.name,
							url: item.url
						});
					}
				}
				this.setData({
					swiperList: swiperList,
					prevNumList4: this.data.swiperList.length - 1,
				})
				this.data.timerList4 = setInterval(this.autoPlayList4, 3000)
			}
		})
		this.getNewsList()
		// 推荐信息
		this.getList()
		this.setData({
			role: role,
			tableName: table,
			user: user,
			menuList: menuList,
		})
	},
	onSwiperTap(e) {
		if(e.url) {
			if (e.url.indexOf('https') != -1) {
				// #ifdef MP-WEIXIN
				wx.navigateTo({
					url: '/auth/linkOthers/linkOthers?url=' + encodeURIComponent(e.url),
				});
				return false
				// #endif
				window.open(e.url)
			} else {
				this.$utils.jump(e.url)
			}
		}
	},
	getList() {
		this.getminsuxinxiRecom()
	},
	getminsuxinxiRecom() {
		let params = {
			page: 1,
			limit: 4,
			sfsh: '是',
		}
		let url = 'minsuxinxi/autoSort'
		if(wx.getStorageSync("appUserid")) {
			url = 'minsuxinxi/autoSort2'
		}
		api.get(url,params).then((res)=>{
			res.data.list = res.data.list.map(item=>{
				item.tupian = (item.tupian?item.tupian.split(',')[0]:'')
				return item;
			})
			this.setData({
				minsuxinxilist: res.data.list,
			})
		})
	},
	onNewsDetailTap(e) {
		let id = e.currentTarget.dataset.id;
		utils.jump(`../news-detail/news-detail?id=${id}`)
	},
	newsTabClick2(e){
		let index = e.currentTarget.dataset.index
		this.setData({
			newsIndex2: index
		})
		this.getNewsList()
	},
	getNewsList() {
		let params = {
			page: 1,
			limit: 4,
			sort: 'id',
			order: 'desc',
		}
		api.get('news/list', params).then((res)=>{
			this.setData({
				news: res.data.list
			})
		})
	},
	autoPlayList4() {
		var numList4 = this.data.numList4
		numList4++
		if (numList4 == this.data.swiperList.length) numList4 = 0
		this.setData({
			prevNumList4: this.data.numList4,
			numList4: numList4
		})
	},
	touchStart(event) {
		this.setData({
			startX: event.touches[0].clientX
		})
		
		clearInterval(this.data.timerList4)
		this.setData({
			flagList4: true
		})
	},
	touchMove(event) {
		const currentX = event.touches[0].clientX;
		const deltaX = currentX - this.data.startX;
		
		if (deltaX > 50) {
			// 向右滑动逻辑
			if (this.data.flagList4) {
				this.setData({
					flagList4: false
				})
				var numList4 = this.data.numList4
				numList4--
				if (numList4 < 0) numList4 = this.data.swiperList.length - 1
				this.setData({
					prevNumList4: this.data.numList4,
					numList4: numList4
				})
			}
			
		} else if (deltaX < -50) {
			// 向左滑动逻辑
			if (this.data.flagList4) {
				this.setData({
					flagList4: false
				})
				
				var numList4 = this.data.numList4
				numList4++
				if (numList4 == this.data.swiperList.length) numList4 = 0
				this.setData({
					prevNumList4: this.data.numList4,
					numList4: numList4
				})
			}
		}
	},
	touchEnd() {
		this.setData({
			startX: 0,
			flagList4: false
		})
		this.data.timerList4 = setInterval(this.autoPlayList4, 3000)
	},
	onDetailTap(e) {
		let tableName = e.currentTarget.dataset.tablename;
		let id = e.currentTarget.dataset.id;
		utils.jump(`../${tableName}/detail?id=${id}`)
	},
	onPageTap2(e) {
		let tableName = e.currentTarget.dataset.tablename;
		let url = '../' + tableName + '/list'
		utils.jump(url);
	},
	scrollTopClick(){
		wx.pageScrollTo({
			scrollTop: 0
		})
	},
})