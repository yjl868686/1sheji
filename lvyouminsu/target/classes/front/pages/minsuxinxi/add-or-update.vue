  

<template>
<view class="content">
	<view :style='{"width":"100%","padding":"48rpx 24rpx 48rpx 24rpx","position":"relative","background":"#e8f1ed","height":"100%"}' v-if="showType==1">
		<form :style='{"width":"100%","padding":"40rpx","background":"#fff","display":"block","height":"auto"}' class="app-update-pv">


































			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">民宿编号</view>
				<view :style='{"padding":"0px 24rpx 0 24rpx","margin":"0px","lineHeight":"80rpx","fontSize":"28rpx","color":"#000","flex":"1"}' class="right-input">
					{{ruleForm.minsubianhao}}
				</view>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">民宿名称</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.minsumingcheng" v-model="ruleForm.minsumingcheng" placeholder="民宿名称"  type="text"></input>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="" @tap="tupianTap">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">图片</view>
				<image :style='{"width":"80rpx","borderRadius":"100%","objectFit":"cover","display":"block","height":"80rpx"}' class="avator" v-if="ruleForm.tupian" :src="baseUrl+ruleForm.tupian.split(',')[0]" mode="aspectFill"></image>
				<image :style='{"width":"80rpx","borderRadius":"100%","objectFit":"cover","display":"block","height":"80rpx"}' class="avator" v-else src="../../static/gen/upload.png" mode="aspectFill"></image>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class=" select">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">房间类型</view>
				<picker :disabled="ro.fangjianleixing" :style='{"width":"100%","flex":"1","height":"auto"}' @change="fangjianleixingChange" :value="fangjianleixingIndex" :range="fangjianleixingOptions">
					<view :style='{"width":"100%","lineHeight":"80rpx","fontSize":"30rpx","color":"#1ccb96"}' class="uni-input">{{ruleForm.fangjianleixing?ruleForm.fangjianleixing:"请选择房间类型"}}</view>
				</picker>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">民宿位置</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.minsuweizhi" v-model="ruleForm.minsuweizhi" placeholder="民宿位置"  type="text"></input>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class=" select">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">房间状态</view>
				<picker :disabled="ro.fangjianzhuangtai" :style='{"width":"100%","flex":"1","height":"auto"}' @change="fangjianzhuangtaiChange" :value="fangjianzhuangtaiIndex" :range="fangjianzhuangtaiOptions">
					<view :style='{"width":"100%","lineHeight":"80rpx","fontSize":"30rpx","color":"#1ccb96"}' class="uni-input">{{ruleForm.fangjianzhuangtai?ruleForm.fangjianzhuangtai:"请选择房间状态"}}</view>
				</picker>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">价格/天</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.jiage" v-model="ruleForm.jiage" placeholder="价格/天" type="digit" @input="numberChange"></input>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">房间设施</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.fangjiansheshi" v-model="ruleForm.fangjiansheshi" placeholder="房间设施"  type="text"></input>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">商家账号</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.shangjiazhanghao" v-model="ruleForm.shangjiazhanghao" placeholder="商家账号"  type="text"></input>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">商家名称</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.shangjiamingcheng" v-model="ruleForm.shangjiamingcheng" placeholder="商家名称"  type="text"></input>
			</view>
			<view :style='{"padding":"4rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"#fff","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","minWidth":"200rpx","fontWeight":"500"}' class="title">可约日期</view>
				<input :disabled="ro.reduciblenum" :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' v-model="ruleForm.reduciblenum" placeholder="可约日期" @tap="toggleTab('reduciblenum')"></input>
			</view>
                 
			<view :style='{"padding":"10rpx 20rpx","margin":"0","borderColor":"#1ccb9690","borderRadius":"0","borderWidth":"2rpx","background":"#fff","width":"100%","borderStyle":"dotted","height":"auto"}' class="">
				<view :style='{"width":"100%","lineHeight":"80rpx","fontSize":"30rpx","color":"#666","fontWeight":"500"}' class="title">房间简介</view>
				<xia-editor ref="fangjianjianjie" :style='{"minHeight":"300rpx","border":"0px solid #efefef","width":"100%","fontSize":"30rpx","height":"auto"}' v-model="ruleForm.fangjianjianjie" placeholder="房间简介" @editorChange="fangjianjianjieChange"></xia-editor>
			</view>
			
			<view :style='{"width":"100%","padding":"0","margin":"40rpx 0 40rpx 0","justifyContent":"center","display":"flex","height":"auto"}' class="btn" >
				<button :style='{"border":"0","padding":"0","margin":"0 40rpx 0 0","color":"#fff","borderRadius":"0px","background":"#1ccb96","width":"250rpx","lineHeight":"80rpx","fontSize":"30rpx","height":"80rpx"}' @tap="onSubmitTap(null)" class="bg-red">提交</button>
			</view>
		</form>
		<w-picker  mode="date" step="1" :current="false" :hasSecond="false" @confirm="reduciblenumConfirm" ref="reduciblenum" themeColor="#333333"></w-picker>
		<w-picker  mode="dateTime" step="1" :current="false" :hasSecond="false" @confirm="clicktimeConfirm" ref="clicktime" themeColor="#333333"></w-picker>
	</view>
	<view v-else-if="showType==2">
		<view style="width: 100%;display: flex;flex-wrap: wrap;padding: 10px;">
			<button style="margin: 0 10px 0 0" v-if="(userid&&isAuth('minsuxinxi','房间类型占比'))||(!userid&&isAuthFront('minsuxinxi','房间类型占比'))" size="mini" type="primary" @click="chartClick1()">
				房间类型占比
			</button>
			<button style="margin: 0 10px 0 0" v-if="(userid&&isAuth('minsuxinxi','民宿浏览量'))||(!userid&&isAuthFront('minsuxinxi','民宿浏览量'))" size="mini" type="primary" @click="chartClick2()">
				民宿浏览量
			</button>
		</view>
		<view style="width: 100%;">
			<view v-if="chartType1" style="width: 100%;text-align: center;line-height: 2;font-size: 12px;color: #000">
				房间类型占比
			</view>
			<qiun-data-charts
				v-if="chartType1"
				style="width: 100%;height:"
				type="pie"
				:opts="opts1"
				:chartData="chartData1">
			</qiun-data-charts>
			<view v-if="chartType2" style="width: 100%;text-align: center;line-height: 2;font-size: 12px;color: #000">
				民宿浏览量
			</view>
			<qiun-data-charts
				v-if="chartType2"
				style="width: 100%;height:"
				type="bar"
				:opts="opts2"
				:chartData="chartData2">
			</qiun-data-charts>
		</view>
	</view>
</view>
</template>

<script>
	import wPicker from "@/components/w-picker/w-picker.vue";
	import xiaEditor from '@/components/xia-editor/xia-editor';
	import multipleSelect from "@/components/momo-multipleSelect/momo-multipleSelect";
	import qiunDataCharts from '@/components/qiun-data-charts/components/qiun-data-charts/qiun-data-charts.vue';
	export default {
		data() {
			return {
				cross:'',
				ruleForm: {
				minsubianhao: this.getUUID(),
				minsumingcheng: '',
				tupian: '',
				fangjianleixing: '',
				minsuweizhi: '',
				fangjianzhuangtai: '可预订' ,
				jiage: '',
				fangjiansheshi: '',
				fangjianjianjie: '',
				shangjiazhanghao: '',
				shangjiamingcheng: '',
				reduciblenum: '',
				shhf: '',
				storeupnum: '',
				},
				fangjianleixingOptions: [],
				fangjianleixingIndex: 0,
				fangjianzhuangtaiOptions: [],
				fangjianzhuangtaiIndex: 0,
				// 登录用户信息
				user: {},
				ro:{
				   minsubianhao : false,
				   minsumingcheng : false,
				   tupian : false,
				   fangjianleixing : false,
				   minsuweizhi : false,
				   fangjianzhuangtai : false,
				   jiage : false,
				   fangjiansheshi : false,
				   fangjianjianjie : false,
				   shangjiazhanghao : false,
				   shangjiamingcheng : false,
				   reduciblenum : false,
				   sfsh : false,
				   shhf : false,
				   clicktime : false,
				   clicknum : false,
				   storeupnum : false,
				},
				virtualPay: false,
				showType: 1,
				userid: '',
				chartData1: {},
				opts1: {},
				chartType1: false,
				chartData2: {},
				opts2: {},
				chartType2: false,
			}
		},
		components: {
			wPicker,
			xiaEditor,
			multipleSelect,
			qiunDataCharts,
		},
		computed: {
			baseUrl() {
				return this.$base.url;
			},
			sessionForm() {
				return uni.getStorageSync("appUserid")?JSON.parse(uni.getStorageSync('userSession')):{}
			},



		},
		async onLoad(options) {
			if(options.showType) {
				this.showType = 2
				if(options.userid&&options.userid!='') {
					this.userid = options.userid
				}
				return false
			}else {
				this.showType = 1
			}
			if(options.virtualPay){
				this.virtualPay = true
			}
			this.ruleForm.reduciblenum = this.$utils.getCurDate();
			let table = uni.getStorageSync("nowTable");
			// 获取用户信息
			let res = await this.$api.session(table);
			this.user = res.data;
			
			// ss读取
			this.ruleForm.shangjiazhanghao = this.user.shangjiazhanghao
			this.ro.shangjiazhanghao = true;
			this.ruleForm.shangjiamingcheng = this.user.shangjiamingcheng
			this.ro.shangjiamingcheng = true;

			// 跨表
			this.cross = options.cross;
			if(options.cross){
				var obj = uni.getStorageSync('crossObj');
				for (var o in obj){
					if(o=='minsubianhao'){
						this.ruleForm.minsubianhao = obj[o];
						this.ro.minsubianhao = true;
						continue;
					}
					if(o=='minsumingcheng'){
						this.ruleForm.minsumingcheng = obj[o];
						this.ro.minsumingcheng = true;
						continue;
					}
					if(o=='tupian'){
						this.ruleForm.tupian = obj[o].split(",")[0];
						this.ro.tupian = true;
						continue;
					}
					if(o=='fangjianleixing'){
						this.ruleForm.fangjianleixing = obj[o];
						for(let x in this.fangjianleixingOptions) {
							if(this.fangjianleixingOptions[x] == this.ruleForm.fangjianleixing) {
								this.fangjianleixingIndex = Number(x)
							}
						}
						this.ro.fangjianleixing = true;
						continue;
					}
					if(o=='minsuweizhi'){
						this.ruleForm.minsuweizhi = obj[o];
						this.ro.minsuweizhi = true;
						continue;
					}
					if(o=='fangjianzhuangtai'){
						this.ruleForm.fangjianzhuangtai = obj[o];
						for(let x in this.fangjianzhuangtaiOptions) {
							if(this.fangjianzhuangtaiOptions[x] == this.ruleForm.fangjianzhuangtai) {
								this.fangjianzhuangtaiIndex = Number(x)
							}
						}
						this.ro.fangjianzhuangtai = true;
						continue;
					}
					if(o=='jiage'){
						this.ruleForm.jiage = obj[o];
						this.ro.jiage = true;
						continue;
					}
					if(o=='fangjiansheshi'){
						this.ruleForm.fangjiansheshi = obj[o];
						this.ro.fangjiansheshi = true;
						continue;
					}
					if(o=='fangjianjianjie'){
						this.ruleForm.fangjianjianjie = obj[o];
						this.ro.fangjianjianjie = true;
						continue;
					}
					if(o=='shangjiazhanghao'){
						this.ruleForm.shangjiazhanghao = obj[o];
						this.ro.shangjiazhanghao = true;
						continue;
					}
					if(o=='shangjiamingcheng'){
						this.ruleForm.shangjiamingcheng = obj[o];
						this.ro.shangjiamingcheng = true;
						continue;
					}
					if(o=='reduciblenum'){
						this.ruleForm.reduciblenum = obj[o];
						this.ro.reduciblenum = true;
						continue;
					}
					if(o=='clicktime'){
						this.ruleForm.clicktime = obj[o];
						this.ro.clicktime = true;
						continue;
					}
					if(o=='clicknum'){
						this.ruleForm.clicknum = obj[o];
						this.ro.clicknum = true;
						continue;
					}
					if(o=='storeupnum'){
						this.ruleForm.storeupnum = obj[o];
						this.ro.storeupnum = true;
						continue;
					}
				}
			}

			var fangjianleixingRefParams = {}
			// 下拉框
			res = await this.$api.option(`fangjianleixing`,`fangjianleixing`,fangjianleixingRefParams);
			this.fangjianleixingOptions = res.data;
			this.fangjianleixingOptions.unshift("请选择房间类型");
			if(this.ruleForm.fangjianleixing) {
				for(let x in this.fangjianleixingOptions) {
					if(this.fangjianleixingOptions[x] == this.ruleForm.fangjianleixing) {
						this.fangjianleixingIndex = Number(x)
					}
				}
			}
			// 自定义下拉框值
			this.fangjianzhuangtaiOptions = "已预订,可预订".split(',')
			this.fangjianzhuangtaiOptions.unshift("请选择房间状态");
			if(this.ruleForm.fangjianzhuangtai) {
				for(let x in this.fangjianzhuangtaiOptions) {
					if(this.fangjianzhuangtaiOptions[x] == this.ruleForm.fangjianzhuangtai) {
						this.fangjianzhuangtaiIndex = Number(x)
					}
				}
			}

			// 如果有登录，获取登录后保存的userid
			this.ruleForm.userid = uni.getStorageSync("appUserid")
			if (options.refid) {
				// 如果上一级页面传递了refid，获取改refid数据信息
				this.ruleForm.refid = Number(options.refid);
				this.ruleForm.nickname = uni.getStorageSync("nickname");
			}
			// 如果是更新操作
			if (options.id) {
				this.ruleForm.id = options.id;
				// 获取信息
				res = await this.$api.info(`minsuxinxi`, this.ruleForm.id);
				if(res.data.fangjianleixing) {
					for(let x in this.fangjianleixingOptions) {
						if(this.fangjianleixingOptions[x] == res.data.fangjianleixing) {
							this.fangjianleixingIndex = Number(x)
						}
					}
				}
				if(res.data.fangjianzhuangtai) {
					for(let x in this.fangjianzhuangtaiOptions) {
						if(this.fangjianzhuangtaiOptions[x] == res.data.fangjianzhuangtai) {
							this.fangjianzhuangtaiIndex = Number(x)
						}
					}
				}
				this.ruleForm = res.data;
			}
			this.$forceUpdate()
			if (uni.getStorageSync('raffleType') && uni.getStorageSync('raffleType') != null) {
				uni.removeStorageSync('raffleType')
				setTimeout(() => {
					this.onSubmitTap(null)
				}, 300)
			}
		},
		methods: {
			numberChange(e) {
				e = Number(e)
			},
			fangjianjianjieChange(e) {
				this.ruleForm.fangjianjianjie = e
			},

			// 多级联动参数

			reduciblenumChange(e) {
				this.ruleForm.reduciblenum = e.target.value;
				this.$forceUpdate();
			},

			// 日长控件选择日期时间
			reduciblenumConfirm(val) {
				this.ruleForm.reduciblenum = val.result;
				this.$forceUpdate();
			},
			// 日长控件选择日期时间
			clicktimeConfirm(val) {
				this.ruleForm.clicktime = val.result;
				this.$forceUpdate();
			},

			// 下拉变化
			fangjianleixingChange(e) {
				this.fangjianleixingIndex = e.target.value
				this.ruleForm.fangjianleixing = this.fangjianleixingOptions[this.fangjianleixingIndex]
			},
			// 下拉变化
			fangjianzhuangtaiChange(e) {
				this.fangjianzhuangtaiIndex = e.target.value
				this.ruleForm.fangjianzhuangtai = this.fangjianzhuangtaiOptions[this.fangjianzhuangtaiIndex]
			},

			tupianTap() {
				if(this.ro.tupian){
					return false
				}
				let _this = this;
				this.$api.upload(function(res) {
					_this.ruleForm.tupian = 'upload/' + res.file;
					_this.$forceUpdate();
				});
			},

			getUUID () {
				return new Date().getTime();
			},
			async onSubmitTap(subMitType=null) {
				let that = this
				if(this.ruleForm.minsubianhao){
					this.ruleForm.minsubianhao = String(this.ruleForm.minsubianhao)
				}
				//跨表计算判断
				var obj;
				if((!this.ruleForm.minsumingcheng)){
					this.$utils.msg(`民宿名称不能为空`);
					return
				}
				if((!this.ruleForm.fangjianleixing)){
					this.$utils.msg(`房间类型不能为空`);
					return
				}
				if((!this.ruleForm.minsuweizhi)){
					this.$utils.msg(`民宿位置不能为空`);
					return
				}
				if((!this.ruleForm.jiage)){
					this.$utils.msg(`价格/天不能为空`);
					return
				}
				if(this.ruleForm.jiage&&(!this.$validate.isNumber(this.ruleForm.jiage))){
					this.$utils.msg(`价格/天应输入数字`);
					return
				}
				if(this.ruleForm.clicknum&&(!this.$validate.isIntNumer(this.ruleForm.clicknum))){
					this.$utils.msg(`点击次数应输入整数`);
					return
				}
				if(this.ruleForm.storeupnum&&(!this.$validate.isIntNumer(this.ruleForm.storeupnum))){
					this.$utils.msg(`收藏数应输入整数`);
					return
				}
				//更新跨表属性
				var crossuserid;
				var crossrefid;
				var crossoptnum;
				if(this.cross){
					var statusColumnName = uni.getStorageSync('statusColumnName');
					var statusColumnValue = uni.getStorageSync('statusColumnValue');
					if(statusColumnName!='') {
						if(!obj) {
							obj = uni.getStorageSync('crossObj');
						}
						if(!statusColumnName.startsWith("[")) {
							for (var o in obj){
								if(o==statusColumnName){
									obj[o] = statusColumnValue;
								}
							}
							var table = uni.getStorageSync('crossTable');
							await this.$api.update(`${table}`, obj);
						} else {
								crossuserid=Number(uni.getStorageSync('appUserid'));
								crossrefid=obj['id'];
								crossoptnum=uni.getStorageSync('statusColumnName');
								crossoptnum=crossoptnum.replace(/\[/,"").replace(/\]/,"");
						}
					}
					if(crossrefid && crossuserid) {
						this.ruleForm.crossuserid=crossuserid;
						this.ruleForm.crossrefid=crossrefid;
						let params = {
							page: 1,
							limit:10,
							crossuserid:crossuserid,
							crossrefid:crossrefid,
						}
						let res = await this.$api.list(`minsuxinxi`, params);
						if (res.data.total >= crossoptnum) {
							this.$utils.msg(uni.getStorageSync('tips'));
							uni.removeStorageSync('crossCleanType');
							return false;
						}
					}
					//跨表计算
				}
				let oet = {}
				if(this.ruleForm.id){
					await this.$api.update(`minsuxinxi`, this.ruleForm);
				}else{
					oet = await this.$api.add(`minsuxinxi`, this.ruleForm);
				}
				if(this.cross){
					uni.setStorageSync('crossCleanType',true);
				}
				that.$utils.msgBack('提交成功');
			},
			optionsChange(e) {
				this.index = e.target.value
			},
			bindDateChange(e) {
				this.date = e.target.value
			},
			getDate(type) {
				const date = new Date();
				let year = date.getFullYear();
				let month = date.getMonth() + 1;
				let day = date.getDate();
				if (type === 'start') {
					year = year - 60;
				} else if (type === 'end') {
					year = year + 2;
				}
				month = month > 9 ? month : '0' + month;;
				day = day > 9 ? day : '0' + day;
				return `${year}-${month}-${day}`;
			},
			toggleTab(str) {
				if(this.ro[str]){
					return false
				}
				this.$refs[str].show();
			},
			async chartClick1() {
				let res = await this.$api.getPublic('minsuxinxi/group/fangjianleixing')
				res = res.data
				let xAxis = [];
				let yAxis = [];
				let pArray = []
				for(let i=0;i<res.length;i++){
					xAxis.push(res[i]['fangjianleixing']);
					yAxis.push(parseFloat((res[i].total)));
					pArray.push({
						value: parseFloat((res[i].total)),
						name: res[i]['fangjianleixing']
					})
				}
				this.opts1 = {
					color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
					padding: [5,5,5,5],
					enableScroll: false,
					extra: {
						pie: {
							activeOpacity: 0.5,
							activeRadius: 10,
							offsetAngle: 0,
							labelWidth: 15,
							border: false,
							borderWidth: 3,
							borderColor: "#FFFFFF"
						}
					}
				}
				this.chartData1 = {
					series: [
						{
							data: pArray
						}
					]
				};
				this.chartType1 = true
			},
			async chartClick2() {
				let res = await this.$api.getPublic('minsuxinxi/value/fangjianleixing/clicknum')
				res = res.data
				let xAxis = [];
				let yAxis = [];
				let pArray = []
				for(let i=0;i<res.length;i++){
					xAxis.push(res[i]['fangjianleixing']);
					yAxis.push(parseFloat((res[i].total)));
					pArray.push({
						value: parseFloat((res[i].total)),
						name: res[i]['fangjianleixing']
					})
				}
				this.opts2 = {
					color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
					padding: [15,30,0,5],
					enableScroll: false,
					xAxis: {
						boundaryGap: "justify",
						disableGrid: false,
						min: 0,
						axisLine: false,
						max: 40
					},
					legend: {
						show: false
					},
					yAxis: {},
					extra: {
						bar: {
							type: "group",
							width: 30,
							meterBorde: 1,
							meterFillColor: "#FFFFFF",
							activeBgColor: "#000000",
							activeBgOpacity: 0.08,
							linearType: "custom",
							barBorderCircle: true,
							seriesGap: 2,
							categoryGap: 2
						}
					}
				}
				this.chartData2 = {
					categories: xAxis,
					series: [
						{
							data: yAxis
						}
					]
				};
				this.chartType2 = true
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		min-height: calc(100vh - 44px);
		box-sizing: border-box;
	}
</style>
