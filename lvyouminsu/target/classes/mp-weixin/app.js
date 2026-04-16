// app.js
const utils = require('./utils/utils')
const menu = require('./utils/menu')
const api = require('./api/http')
const base = require('./api/base')
const validate = require('./utils/validate')
App({
	remindTimer: null,
	onLaunch() {
	},
	globalData: {
		userInfo: null
	},
	utils: utils,
	menu: menu.menu,
	api: api,
	base: base,
	validate: validate,
})