	import Vue from 'vue';
//配置路由
	import VueRouter from 'vue-router'
	Vue.use(VueRouter);
//1.创建组件
	import Index from '@/views/index'
	import Home from '@/views/home'
	import Login from '@/views/login'
	import NotFound from '@/views/404'
	import UpdatePassword from '@/views/update-password'
	import pay from '@/views/pay'
	import register from '@/views/register'
	import center from '@/views/center'
	import yonghu from '@/views/modules/yonghu/list'
	import shangjia from '@/views/modules/shangjia/list'
	import fangjianleixing from '@/views/modules/fangjianleixing/list'
	import minsuxinxi from '@/views/modules/minsuxinxi/list'
	import minsuyuding from '@/views/modules/minsuyuding/list'
	import quxiaoyuding from '@/views/modules/quxiaoyuding/list'
	import minsuruzhu from '@/views/modules/minsuruzhu/list'
	import minsutuifang from '@/views/modules/minsutuifang/list'
	import pingjiaxinxi from '@/views/modules/pingjiaxinxi/list'
	import news from '@/views/modules/news/list'
	import newstype from '@/views/modules/newstype/list'
	import chatmessage from '@/views/modules/chatmessage/list'
	import friend from '@/views/modules/friend/list'
	import users from '@/views/modules/users/list'
import config from '@/views/modules/config/list'

//2.配置路由   注意：名字
export const routes = [{
	path: '/',
	name: '系统首页',
	component: Index,
	children: [{
		// 这里不设置值，是把main作为默认页面
		path: '/',
		name: '系统首页',
		component: Home,
		meta: {icon:'', title:'center', affix: true}
	}, {
		path: '/updatePassword',
		name: '修改密码',
		component: UpdatePassword,
		meta: {icon:'', title:'updatePassword'}
	}, {
		path: '/pay',
		name: '支付',
		component: pay,
		meta: {icon:'', title:'pay'}
	}, {
		path: '/center',
		name: '个人信息',
		component: center,
		meta: {icon:'', title:'center'}
	}
	,{
		path: '/yonghu',
		name: '用户',
		component: yonghu
	}
	,{
		path: '/shangjia',
		name: '民宿商家',
		component: shangjia
	}
	,{
		path: '/fangjianleixing',
		name: '房间类型',
		component: fangjianleixing
	}
	,{
		path: '/minsuxinxi',
		name: '民宿信息',
		component: minsuxinxi
	}
	,{
		path: '/minsuyuding',
		name: '民宿预订',
		component: minsuyuding
	}
	,{
		path: '/quxiaoyuding',
		name: '取消预订',
		component: quxiaoyuding
	}
	,{
		path: '/minsuruzhu',
		name: '民宿入住',
		component: minsuruzhu
	}
	,{
		path: '/minsutuifang',
		name: '民宿退房',
		component: minsutuifang
	}
	,{
		path: '/pingjiaxinxi',
		name: '评价信息',
		component: pingjiaxinxi
	}
	,{
		path: '/news',
		name: '公告资讯',
		component: news
	}
	,{
		path: '/newstype',
		name: '资讯分类',
		component: newstype
	}
	,{
		path: '/chatmessage',
		name: '消息表',
		component: chatmessage
	}
	,{
		path: '/friend',
		name: '好友表',
		component: friend
	}
	,{
		path: '/users',
		name: '管理员',
		component: users
	}
	,{
		path: '/config/:type',
		name: '配置管理',
		component: config
	}
	]
	},
	{
		path: '/login',
		name: 'login',
		component: Login,
		meta: {icon:'', title:'login'}
	},
	{
		path: '/register',
		name: 'register',
		component: register,
		meta: {icon:'', title:'register'}
	},
	{
		path: '*',
		component: NotFound
	}
]
//3.实例化VueRouter  注意：名字
const router = new VueRouter({
	mode: 'hash',
	/*hash模式改为history*/
	routes // （缩写）相当于 routes: routes
})
const originalPush = VueRouter.prototype.push
//修改原型对象中的push方法
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}
export default router;
