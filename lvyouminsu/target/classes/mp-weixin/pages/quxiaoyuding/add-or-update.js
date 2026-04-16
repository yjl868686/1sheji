  
const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
const des = getApp().des
const computedBehavior = require("miniprogram-computed").behavior;
Page({
	behaviors: [computedBehavior],
	data: {
		cross:'',
		baseurl: base.base.url,
		isAuth: [],
		userid: '',
		ruleForm: {


			minsubianhao: '',


			minsumingcheng: '',


			tupian: '',


			shangjiazhanghao: '',


			shangjiamingcheng: '',


			fangjianleixing: '',


			jiage: '',


			ruzhutianshu: '',


			dingdanjine: '',


			quxiaoshijian: '',


			zhanghao: '',


			xingming: '',


			shouji: '',


			startdate: '',


			enddate: '',
		},
		startdatestarttime: '',
		enddatestarttime: '',
		// 登录用户信息
		user: {},
		ro:{
			minsubianhao : false,
			minsumingcheng : false,
			tupian : false,
			shangjiazhanghao : false,
			shangjiamingcheng : false,
			fangjianleixing : false,
			jiage : false,
			ruzhutianshu : false,
			dingdanjine : false,
			quxiaoshijian : false,
			zhanghao : false,
			xingming : false,
			shouji : false,
			startdate : false,
			enddate : false,
		},
		showType: 1,
	},
	computed:{



	},
	async onLoad(options) {
		let user = {}
		await api.get(`${wx.getStorageSync("nowTable")}/session`).then(rs=>{
			user = rs.data
		})
		let ruleForm = this.data.ruleForm
		let ro = this.data.ro
		// ss读取
		ruleForm.zhanghao = user.zhanghao
		ro.zhanghao = true;
		ruleForm.xingming = user.xingming
		ro.xingming = true;
		ruleForm.shouji = user.shouji
		ro.shouji = true;

		this.data.ruleForm.userid = wx.getStorageSync("appUserid")
		if (options.refid) {
			// 如果上一级页面传递了refid，获取改refid数据信息
			this.data.ruleForm.refid = Number(options.refid);
			this.data.ruleForm.nickname = wx.getStorageSync("nickname");
		}
		// 如果是更新操作
		if (options.id) {
			// 获取信息
			await api.get('quxiaoyuding/info/' + options.id).then(res=>{
				ruleForm = res.data;
			})
		}
		this.data.cross = options.cross||false;
		if(options.cross){
			var obj = wx.getStorageSync('crossObj');
			for (var o in obj){
				if(o=='minsubianhao'){
					ruleForm.minsubianhao = obj[o];
					ro.minsubianhao = true;
					continue;
				}
				if(o=='minsumingcheng'){
					ruleForm.minsumingcheng = obj[o];
					ro.minsumingcheng = true;
					continue;
				}
				if(o=='tupian'){
					ruleForm.tupian = obj[o].split(",")[0];
					ro.tupian = true;
					continue;
				}
				if(o=='shangjiazhanghao'){
					ruleForm.shangjiazhanghao = obj[o];
					ro.shangjiazhanghao = true;
					continue;
				}
				if(o=='shangjiamingcheng'){
					ruleForm.shangjiamingcheng = obj[o];
					ro.shangjiamingcheng = true;
					continue;
				}
				if(o=='fangjianleixing'){
					ruleForm.fangjianleixing = obj[o];
					ro.fangjianleixing = true;
					continue;
				}
				if(o=='jiage'){
					ruleForm.jiage = obj[o];
					ro.jiage = true;
					continue;
				}
				if(o=='ruzhutianshu'){
					ruleForm.ruzhutianshu = obj[o];
					ro.ruzhutianshu = true;
					continue;
				}
				if(o=='dingdanjine'){
					ruleForm.dingdanjine = obj[o];
					ro.dingdanjine = true;
					continue;
				}
				if(o=='quxiaoshijian'){
					ruleForm.quxiaoshijian = obj[o];
					ro.quxiaoshijian = true;
					continue;
				}
				if(o=='zhanghao'){
					ruleForm.zhanghao = obj[o];
					ro.zhanghao = true;
					continue;
				}
				if(o=='xingming'){
					ruleForm.xingming = obj[o];
					ro.xingming = true;
					continue;
				}
				if(o=='shouji'){
					ruleForm.shouji = obj[o];
					ro.shouji = true;
					continue;
				}
				if(o=='startdate'){
					ruleForm.startdate = obj[o];
					ro.startdate = true;
					continue;
				}
				if(o=='enddate'){
					ruleForm.enddate = obj[o];
					ro.enddate = true;
					continue;
				}
			}
		}
		this.setData({
			user: user,
			ro: ro,
			ruleForm: ruleForm,
			userid: wx.getStorageSync("appUserid"),
			[`ruleForm.quxiaoshijian`]:  utils.getCurDateTime(),
			startdatestarttime: utils.getCurDate(),
			enddatestarttime: utils.getCurDate(),
		})
		if (wx.getStorageSync('raffleType') && wx.getStorageSync('raffleType') != null) {
			wx.removeStorageSync('raffleType')
			setTimeout(() => {
				this.onSubmitTap(null)
			}, 300)
		}
	},
	// 输入框回调
	bindKeyInput(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.name}`]:e.detail.value
		})
	},
	// 下拉选择
	selChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.columnname}`]: this.data[`${e.target.dataset.columnname}Options`][e.detail.value],
			[`${e.target.dataset.columnname}Index`]: e.detail.value
		})
	},
	// 下拉多选
	mulSelShow(e) {
		if(this.data.ro[e.target.dataset.columnname]) {
			return false
		}
		this.setData({
			[`${e.target.dataset.columnname}Show`]: true
		})
	},
	async mulSelConfirm(e){
		let columnname = e.target.dataset.columnname
		this.setData({
			[`${columnname}Show`]: false,
			[`ruleForm.${columnname}`]: e.detail.join(','),
			[`ruleForm.${columnname}s`]: e.detail
		})
	},
	mulSelCancel(e){
		this.setData({
			[`${e.target.dataset.columnname}Show`]: false
		})
	},
	// 日期时间选择
	dateTimeShow(e) {
		if(this.data.ro[e.target.dataset.columnname]) {
			return false
		}
		var name = e.target.dataset.columnname + 'Show'
		this.setData({
			[name]:true
		})
	},
	dateTimeChange(e) {
		var name = e.target.dataset.columnname
		this.setData({
			[`ruleForm.${name}`]: e.detail.date,
			[`${name}Show`]: false
		})
	},
	dateTimeCancel(e){
		var name = e.target.dataset.columnname
		this.setData({
			[`${name}Show`]: false
		})
	},
	// 日期选择
	dateChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.columnname}`]: e.detail.value
		})
	},
	// 富文本回调
	editorChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.name}`]:e.detail
		})
	},
	// 上传回调
	uploadTap(e) {
		if(this.data.ro[e.currentTarget.dataset.columnname]) {
			return false
		}
		api.upload(e.currentTarget.dataset.mediatype).then((res)=>{
			this.setData({
				[`ruleForm.${e.currentTarget.dataset.columnname}`]: 'upload/' + res.file
			})
		})
	},
	getUUID () {
		return new Date().getTime();
	},
	areTimeRangesOverlapping(start1, end1, start2, end2) {
		// 将字符串时间转换为 Date 对象
		const date1Start = new Date(start1);
		const date1End = new Date(end1);
		const date2Start = new Date(start2);
		const date2End = new Date(end2);
		// 检查是否有重叠
		// 情况1: 时间段1在时间段2之后开始且在时间段2结束之前结束
		// 情况2: 时间段2在时间段1之后开始且在时间段1结束之前结束
		return (date1Start <= date2End && date1End >= date2Start) ||
				(date2Start <= date1End && date2End >= date1Start);
	},
	beforeSubmit() {
		this.onSubmitTap(null)
	},
	async onSubmitTap(subMitType) {
		let that = this
		//跨表计算判断
		var obj;
		if(this.data.ruleForm.jiage&&(!validate.isNumber(this.data.ruleForm.jiage))){
			utils.msg(`价格/天应输入数字`);
			return
		}
		if((!this.data.ruleForm.ruzhutianshu)){
			utils.msg(`入住天数不能为空`);
			return
		}
		if(this.data.ruleForm.ruzhutianshu&&(!validate.isIntNumer(this.data.ruleForm.ruzhutianshu))){
			utils.msg(`入住天数应输入整数`);
			return
		}
		if(this.data.ruleForm.dingdanjine&&(!validate.isNumber(this.data.ruleForm.dingdanjine))){
			utils.msg(`订单金额应输入数字`);
			return
		}
		// 冲突判定
		let type = true
		let time = ''
		let otj = await api.get('quxiaoyuding/list', {
			minsumingcheng: this.data.ruleForm.minsumingcheng,
		})
		if(otj.data.list.length) {
			for(let x in otj.data.list) {
				if(this.areTimeRangesOverlapping(this.data.ruleForm.startdate,this.data.ruleForm.enddate,otj.data.list[x].startdate,otj.data.list[x].enddate)) {
					time = `${otj.data.list[x].startdate}-${otj.data.list[x].enddate}`
					type = false
				}
			}
		}
		if(!type) {
			utils.msg(`${time}时间内被预约`);
			return false
		}
		//更新跨表属性
		var crossuserid;
		var crossrefid;
		var crossoptnum;
		var crossoptnum2;
		if(this.data.cross){
			var statusColumnName = wx.getStorageSync('statusColumnName');
			var statusColumnValue = wx.getStorageSync('statusColumnValue');
			if(statusColumnName!='') {
				if(!obj) {
					obj = wx.getStorageSync('crossObj');
				}
				if(!statusColumnName.startsWith("[")) {
					var notUpdateColumn = 'fangjianzhuangtai'.split(',')
					if(changeInList(statusColumnName,notUpdateColumn)) {
						for (var o in obj){
							if(o==statusColumnName){
								obj[o] = statusColumnValue;
							}
						}
						var table = wx.getStorageSync('crossTable');
						await api.post(`${table}/update`,obj).then(rs=>{})
					}
					function changeInList(name,arr){
						for(let x in arr) {
							if(arr[x] == name) {
								return false
							}
						}
						return true
					}
				} else {
					   crossuserid=Number(wx.getStorageSync('appUserid'));
					   crossrefid=obj['id'];
					   crossoptnum=wx.getStorageSync('statusColumnName');
					   crossoptnum=crossoptnum.replace(/\[/,"").replace(/\]/,"");
				}
			}
			//跨表计算
		}
		if(crossrefid && crossuserid) {
			this.data.ruleForm.crossuserid=crossuserid;
			this.data.ruleForm.crossrefid=crossrefid;
			let params = {
				page: 1,
				limit: 10,
				crossuserid: crossuserid,
				crossrefid: crossrefid,
			}
			await api.get('quxiaoyuding/list',params).then(rs=>{
				crossoptnum2 = rs.data.total
			})
		}
		if (crossoptnum2&&crossoptnum2 >= crossoptnum) {
			utils.msg(wx.getStorageSync('tips'));
			wx.removeStorageSync('crossCleanType');
			return false;
		}
		if(this.data.cross) {
			await api.post('updateColumn/minsuxinxi/1', {
				csuUpdateColumn: 'fangjianzhuangtai',
				csuUpdateColumnValue: '可预订',
				csuConditionColumn: 'minsubianhao',
				csuConditionColumnValue: this.data.ruleForm.minsubianhao
			}).then(ott=>{
				if(ott.code!=0) {
					utils.msg('已取消');
					return false
				}
			})
		}
		let hasBackType = false
		if(this.data.cross) {
			if(this.data.ruleForm.minsubianhao) {
				await api.post('deleteColumn/minsuyuding', {
					csuConditionColumn: 'minsubianhao',
					csuConditionColumnValue: this.data.ruleForm.minsubianhao
				}).then(ott=>{
					if(ott.code==0) {
						hasBackType = true
					}
				})
			}
		}
		let oet = {}
		let url = 'quxiaoyuding/add'
		if(this.data.ruleForm.id){
			url = 'quxiaoyuding/update'
		}
		await api.post(url, this.data.ruleForm).then(async oet=>{
			if(this.data.cross){
				wx.setStorageSync('crossCleanType',true);
			}
			if(hasBackType) {
				utils.msgBack('提交成功',1500,2);
			}else {
				utils.msgBack('提交成功');
			}
		})
	},
})