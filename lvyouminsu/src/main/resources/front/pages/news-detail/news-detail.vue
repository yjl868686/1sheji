<template>
	<view :style='{"minHeight":"100vh","width":"100%","padding":"0px","position":"relative","background":"#e8f1ed","height":"auto"}'>
		<view class="title" :style='{"padding":"0","margin":"0","color":"#000","borderRadius":"20rpx 20rpx 0 0","textAlign":"center","background":"none","lineHeight":"80rpx","fontSize":"36rpx"}'>{{detail.title}}</view>
		
		<view :style='{"alignItems":"center","color":"#999","flexWrap":"wrap","background":"none","display":"flex","width":"100%","fontSize":"28rpx","justifyContent":"center"}'>
			<view :style='{"width":"100%","padding":"0 20rpx","margin":"20rpx 0","textAlign":"right","order":"2"}'>
				<text class="icon iconfont icon-shijian21" :style='{"margin":"0 4rpx 0 0","lineHeight":"1.5","fontSize":"inherit","color":"inherit"}'></text>
				<text :style='{"color":"inherit","lineHeight":"1.5","fontSize":"inherit"}'>发布时间：{{detail.addtime}}</text>
			</view>
			<view :style='{"padding":"0","margin":"0 20rpx 0 0"}'>
				<text class="icon iconfont icon-geren16" :style='{"margin":"0 4rpx 0 0","lineHeight":"1.5","fontSize":"inherit","color":"inherit"}'></text>
				<text :style='{"color":"inherit","lineHeight":"1.5","fontSize":"inherit"}'>{{detail.name}}</text>
			</view>
			<view :style='{"padding":"0","margin":"0 20rpx 0 0"}'>
				<text class="icon iconfont icon-shoucang10" :style='{"margin":"0 4rpx 0 0","lineHeight":"1.5","fontSize":"inherit","color":"inherit"}'></text>
				<text :style='{"color":"inherit","lineHeight":"1.5","fontSize":"inheritx"}'>{{detail.storeupnum}}</text>
			</view>
		</view>
		<view :style='{"padding":"20rpx","margin":"0px auto","background":"none","justifyContent":"space-between","display":"flex","order":"4"}'>
			<view :style='{"padding":"16rpx 50rpx","borderRadius":"40rpx","background":"none","display":"flex"}' @click="collectClick">
				<text class="icon iconfont" :style='{"margin":"0 4rpx 0 0","lineHeight":"1.5","fontSize":"28rpx","color":"#666"}' :class="collectType?'icon-shoucang10':'icon-shoucang10'"></text>
				<text :style='{"color":"#666","lineHeight":"1.5","fontSize":"28rpx"}'>{{collectType?'已':''}}收藏</text>
			</view>
		</view>
		
		<view class="content" :style='{"border":"0px solid #ddd","padding":"20rpx","margin":"0","background":"none","width":"100%","lineHeight":"1.5","height":"auto"}'>
			<rich-text class="ql-snow ql-editor" :nodes="detail.content"></rich-text>
		</view>
		
		<div :style='{"padding":"0 0 40rpx","margin":"0px auto","borderRadius":"0px","background":"none","display":"flex","width":"100%","justifyContent":"center","height":"auto"}'>
			<div @click="prepDetailClick" :style='{"padding":"0 20rpx","margin":"0 40rpx 0 0","color":"#ffff","borderRadius":"20rpx","textAlign":"center","background":"#03b882","width":"auto","lineHeight":"80rpx","fontSize":"28rpx"}'>上一篇：prev</div>
			<div @click="nextDetailClick" :style='{"padding":"0 20rpx","color":"#fff","borderRadius":"20rpx","textAlign":"center","background":"#03b882","width":"auto","lineHeight":"80rpx","fontSize":"28rpx"}'>下一篇：next</div>
		</div>
		


	</view>
</template>
<script>
	export default {
		data() {
			return {
				detail: {},
				id: '',
				collectType: false,
				collectForm: {},
				allList: [],
				currentIndex: 0,
			}
		},
		async onLoad(options) {
			this.id = options.id;
			this.getInfo()
		},
		computed:{
			baseUrl() {
				return this.$base.url;
			},
			userid(){
				return uni.getStorageSync('appUserid')
			}
		},
		// #ifdef MP-WEIXIN
		onShareAppMessage(){
			var obj = {
				title: this.detail.title,
				imageUrl: this.detail.picture?this.baseUrl + this.detail.picture.split(',')[0]: ''
			}
			return obj
		},
		// #endif
		methods: {
			async getInfo(){
				let res = await this.$api.info('news', this.id)
				res.data.content = res.data.content.replace(/<img/g,'<img style="width: 100%;"');
				this.detail = res.data;
				uni.pageScrollTo({
					scrollTop: 0,
					duration: 100,
				})
				this.getCollect()
				res = await this.$api.list('news',{page:1,limit:100,sort:'addtime',order:'desc'})
				for(let x in res.data.list){
					if(res.data.list[x].id == this.id){
						this.currentIndex = Number(x)
						break
					}
				}
				this.allList = res.data.list
				
			},
			// 上一篇
			prepDetailClick(){
				if(this.currentIndex == 0){
					this.$utils.msg('已经是第一篇了')
					return false
				}
				this.currentIndex--
				this.id = this.allList[this.currentIndex].id
				this.getInfo()
			},
			// 下一篇
			nextDetailClick(){
				if(this.currentIndex == this.allList.length - 1){
					this.$utils.msg('已经是最后一篇了')
					return false
				}
				this.currentIndex++
				this.id = this.allList[this.currentIndex].id
				this.getInfo()
			},
			toDetail(id){
				this.id = id
				this.getInfo()
			},
			// 获取收藏状态
			async getCollect() {
				let res = await this.$api.list('storeup', {
					page: 1,
					limit: 1,
					type: '1',
					userid: uni.getStorageSync('appUserid'),
					refid: this.id,
					tablename: 'news'
				})
				if (res.data.list.length) {
					this.collectType = true
					this.collectForm = res.data.list[0]
				} else {
					this.collectType = false
					this.collectForm = {}
				}
			},
			// 收藏按钮
			async collectClick() {
				let that = this
				if (this.collectType) {
					uni.showModal({
						title: '提示',
						content: '是否取消收藏？',
						async success(res) {
							if (res.confirm) {
								await that.$api.del('storeup', JSON.stringify([that.collectForm.id]))
								that.$utils.msg('取消成功')
								that.detail.storeupnum--
								await that.$api.update('news', that.detail)
								that.getCollect()
							}
						}
					})
				} else {
					await that.$api.add('storeup', {
						userid: uni.getStorageSync('appUserid'),
						refid: this.id,
						type: '1',
						name: this.detail.title,
						picture: this.detail.picture,
						tablename: 'news',
					})
					this.$utils.msg('收藏成功')
					that.detail.storeupnum++
					await that.$api.update('news', that.detail)
					this.getCollect()
				}
			},
		}
	}
</script>

<style scoped lang="scss">
	page {
		background: #FFFFFF;
	}
</style>
