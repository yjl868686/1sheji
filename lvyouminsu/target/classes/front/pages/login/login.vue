<template>
	<view class="content">
		<view class="login-box" :style="{'backgroundImage': indexBgUrl?`url(${$base.url + indexBgUrl})`:''}">
			<view :style='{"border":"0px solid #ffffff","padding":"60rpx 48rpx 48rpx 48rpx","margin":"0","textAlign":"center","display":"flex","justifyContent":"space-between","alignContent":"flex-start","borderRadius":"20rpx","flexWrap":"wrap","background":"none","width":"100%","position":"relative","height":"auto"}'>
				<image :style='{"margin":"0 auto 24rpx auto","borderRadius":"20rpx","top":"-220rpx","left":"40%","display":"none","width":"160rpx","position":"absolute","height":"160rpx"}' :src="indexLogoUrl?($base.url + indexLogoUrl):'http://codegen.caihongy.cn/20241110/c7743dd7fb3a4f63b43ba377286106b2.jpg'" mode="aspectFill"></image>
				<view v-if="loginType==1" :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' class="uni-form-item uni-column">
					<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">账号：</view>
					<input v-model="username" :style='{"border":"0px solid #23baf7","padding":"0 24rpx 0 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' type="text" class="uni-input" name="" placeholder="请输入账号" />
				</view>
				<view v-if="loginType==1" :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' class="uni-form-item uni-column">
					<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">密码：</view>
					<input v-model="password" password :style='{"border":"0px solid #23baf7","padding":"0 24rpx 0 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' type="password" class="uni-input" name="" placeholder="请输入密码" />
				</view>
				<view v-if="roleNum>1&&loginType<=2" :style='{"border":"2rpx solid #1ccb96","margin":"0 0 24rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}'>
					<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">用户类型：</view>
					<picker @change="optionsChange" :value="index" :range="options" :style='{"border":"0px solid #23baf7","padding":"0 20rpx","color":"#666","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}'>
						<view class="uni-picker-type">{{options[index]}}</view>
					</picker>
				</view>
				

				
				<button v-if="loginType==1||loginType==3||loginType==4" class="btn-submit" @tap="onLoginTap" type="primary" :style='{"border":"0","padding":"0 40rpx","margin":"24rpx 0 40rpx 0","color":"#fff","borderRadius":"20rpx","background":"#1ccb96","display":"inline-block","width":"100%","lineHeight":"88rpx","fontSize":"32rpx","minWidth":"200rpx","height":"88rpx"}'>登录</button>
				<button v-if="loginType==2" class="btn-submit" @tap="onFaceLoginTap" type="primary" :style='{"border":"0","padding":"0 40rpx","margin":"24rpx 0 40rpx 0","color":"#fff","borderRadius":"20rpx","background":"#1ccb96","display":"inline-block","width":"100%","lineHeight":"88rpx","fontSize":"32rpx","minWidth":"200rpx","height":"88rpx"}'>人脸识别登录</button>
				<view class="links" :style='{"width":"100%","padding":"0","margin":"0","flexWrap":"wrap","display":"inline-block","height":"auto"}'>
					<view class="link-highlight" @tap="onRegisterTap('yonghu')" :style='{"border":"2rpx solid #1ccb96","padding":"0","margin":"0 20rpx 40rpx 0","color":"#1ccb96","borderRadius":"16rpx","background":"#ffffff80","display":"inline-block","width":"100%","fontSize":"32rpx","lineHeight":"88rpx","height":"88rpx"}'>注册用户</view>
				</view>
				
				<view class="idea1" :style='{"width":"100%","background":"#ff0000","display":"none","height":"80rpx"}'>idea1</view>
				<view class="idea2" :style='{"width":"100%","background":"#ff0000","display":"none","height":"80rpx"}'>idea2</view>
				<view class="idea3" :style='{"width":"100%","background":"#ff0000","display":"none","height":"80rpx"}'>idea3</view>
			</view>
		</view>
	</view>
</template>

<script>
	import menu from '@/utils/menu'
	export default {
		data() {
			return {
				username: '',
				password: '',
				loginType:1,
				codes: [{
					num: 1,
					color: '#000',
					rotate: '10deg',
					size: '16px'
				}, {
					num: 2,
					color: '#000',
					rotate: '10deg',
					size: '16px'
				}, {
					num: 3,
					color: '#000',
					rotate: '10deg',
					size: '16px'
				}, {
					num: 4,
					color: '#000',
					rotate: '10deg',
					size: '16px'
				}],
				options: [
					'请选择登录用户类型',
				],
				optionsValues: [
					'',
					'yonghu',
				],
				index: 0,
				roleNum:0,

				indexBgUrl: '',
				indexLogoUrl: '',
			}
		},
		onLoad() {
			let options = ['请选择登录用户类型'];
			let menus = menu.list();
			this.menuList = menus;
			for(let i=0;i<this.menuList.length;i++){
				if(this.menuList[i].hasFrontLogin=='是'){
					options.push(this.menuList[i].roleName);
					this.roleNum++;
				}
			}
			if(this.roleNum==1) {
				this.index = 1;
			}	
			this.options = options;
			this.styleChange()
			
		},
		onShow() {
		},
		mounted() {
		},
		methods: {
			async styleChange() {
				let rs = await this.$api.getPublic('config/info?name=appLoginBackgroundImg')
				this.indexBgUrl = rs.data?rs.data.value:''
				rs = await this.$api.getPublic('config/info?name=appLoginLogo')
				this.indexLogoUrl = rs.data?rs.data.value:''
			},
			onRegisterTap(tableName) {
				uni.setStorageSync("loginTable", tableName);
				this.$utils.jump('../register/register')
			},
			async onLoginTap() {
				if(this.loginType==1) {
					if (!this.username) {
						this.$utils.msg('请输入用户名')
						return
					}
					if (!this.password) {
						this.$utils.msg('请输入用户密码')
						return
					}
					if (!this.optionsValues[this.index]) {
						this.$utils.msg('请选择登录用户类型')
						return
					}
				}

				this.loginPost()

			},
			async loginPost() {
				let that = this
				let res = await this.$api.login(`${this.optionsValues[this.index]}`, {
					username: this.username,
					password: this.password
				});
				uni.removeStorageSync("useridTag");
				uni.setStorageSync("appToken", res.token);
				uni.setStorageSync("nickname",this.username);
				uni.setStorageSync("nowTable", `${this.optionsValues[this.index]}`);
				res = await this.$api.session(`${this.optionsValues[this.index]}`);
				if(res.data.touxiang) {
					uni.setStorageSync('frontHeadportrait', res.data.touxiang);
				} else if(res.data.headportrait) {
					uni.setStorageSync('frontHeadportrait', res.data.headportrait);
				}
				if(that.optionsValues[that.index]== 'yonghu') {
					uni.setStorageSync('appExamName', res.data.xingming);
				}
				uni.setStorageSync('userSession',JSON.stringify(res.data))
				// 保存用户id
				uni.setStorageSync("appUserid", res.data.id);
				if(res.data.vip) {
					uni.setStorageSync("vip", res.data.vip);
				}
				uni.setStorageSync("appRole", `${this.options[this.index]}`);
				this.$utils.tab('../index/index');
			},
			optionsChange(e) {
				this.index = e.target.value
			}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		height: 100%;
	}
	
	.content {
		height: 100%;
		box-sizing: border-box;
	}
	.login-box {
		padding: 24rpx;
		align-content: center;
		background: url(http://codegen.caihongy.cn/20251205/35b6d7e2066e4b9c943670d1e29b86d6.jpg) no-repeat center top / 100% 100%,#fff;
		display: flex;
		width: 100%;
		min-height: 100vh;
		align-items: center;
		flex-wrap: wrap;
		height: auto;
	}
</style>
