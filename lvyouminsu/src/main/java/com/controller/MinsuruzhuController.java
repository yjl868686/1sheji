package com.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.*;
import java.lang.*;
import java.math.*;
import com.utils.*;
import java.util.stream.Collectors;
import javax.servlet.http.HttpServletRequest;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.annotation.IgnoreAuth;

import com.entity.MinsuruzhuEntity;
import com.entity.view.MinsuruzhuView;

import com.service.MinsuruzhuService;
import com.utils.PageUtils;
import com.utils.R;
import com.utils.MPUtil;
import com.utils.MapUtils;
import com.utils.CommonUtil;
import java.io.IOException;

/**
 * 民宿入住
 * 后端接口
 * @author 
 * @email 
 * @date 2026-03-01 00:04:18
 */
@RestController
@RequestMapping("/minsuruzhu")
public class MinsuruzhuController {
    @Autowired
    private MinsuruzhuService minsuruzhuService;










    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,MinsuruzhuEntity minsuruzhu,
		HttpServletRequest request){
		String tableName = request.getSession().getAttribute("tableName").toString();
		if(tableName.equals("shangjia")) {
			minsuruzhu.setShangjiazhanghao((String)request.getSession().getAttribute("username"));
		}
		if(tableName.equals("yonghu")) {
			minsuruzhu.setZhanghao((String)request.getSession().getAttribute("username"));
		}
        //设置查询条件
        EntityWrapper<MinsuruzhuEntity> ew = new EntityWrapper<MinsuruzhuEntity>();


        //查询结果
		PageUtils page = minsuruzhuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, minsuruzhu), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }


    /**
     * 前台列表
     */
	@IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,MinsuruzhuEntity minsuruzhu,
                @RequestParam(required = false) Double jiagestart,
                @RequestParam(required = false) Double jiageend,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date ruzhushijianstart,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date ruzhushijianend,
                @RequestParam(required = false) Double ruzhutianshustart,
                @RequestParam(required = false) Double ruzhutianshuend,
                @RequestParam(required = false) Double dingdanjinestart,
                @RequestParam(required = false) Double dingdanjineend,
		HttpServletRequest request){
        //设置查询条件
        EntityWrapper<MinsuruzhuEntity> ew = new EntityWrapper<MinsuruzhuEntity>();
        if(jiagestart!=null) ew.ge("jiage", jiagestart);
        if(jiageend!=null) ew.le("jiage", jiageend);
        if(ruzhushijianstart!=null) ew.ge("ruzhushijian", ruzhushijianstart);
        if(ruzhushijianend!=null) ew.le("ruzhushijian", ruzhushijianend);
        if(ruzhutianshustart!=null) ew.ge("ruzhutianshu", ruzhutianshustart);
        if(ruzhutianshuend!=null) ew.le("ruzhutianshu", ruzhutianshuend);
        if(dingdanjinestart!=null) ew.ge("dingdanjine", dingdanjinestart);
        if(dingdanjineend!=null) ew.le("dingdanjine", dingdanjineend);

        //查询结果
		PageUtils page = minsuruzhuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, minsuruzhu), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }




	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( MinsuruzhuEntity minsuruzhu){
       	EntityWrapper<MinsuruzhuEntity> ew = new EntityWrapper<MinsuruzhuEntity>();
      	ew.allEq(MPUtil.allEQMapPre( minsuruzhu, "minsuruzhu"));
        return R.ok().put("data", minsuruzhuService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(MinsuruzhuEntity minsuruzhu){
        EntityWrapper< MinsuruzhuEntity> ew = new EntityWrapper< MinsuruzhuEntity>();
 		ew.allEq(MPUtil.allEQMapPre( minsuruzhu, "minsuruzhu"));
		MinsuruzhuView minsuruzhuView =  minsuruzhuService.selectView(ew);
		return R.ok("查询民宿入住成功").put("data", minsuruzhuView);
    }

    /**
     * 后台详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        MinsuruzhuEntity minsuruzhu = minsuruzhuService.selectById(id);
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(minsuruzhu,deSens);
        return R.ok().put("data", minsuruzhu);
    }

    /**
     * 前台详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        MinsuruzhuEntity minsuruzhu = minsuruzhuService.selectById(id);
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(minsuruzhu,deSens);
        return R.ok().put("data", minsuruzhu);
    }




    /**
     * 后台保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody MinsuruzhuEntity minsuruzhu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(minsuruzhu);
        minsuruzhuService.insert(minsuruzhu);
        return R.ok().put("data",minsuruzhu.getId());
    }

    /**
     * 前台保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody MinsuruzhuEntity minsuruzhu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(minsuruzhu);
        minsuruzhuService.insert(minsuruzhu);
        return R.ok().put("data",minsuruzhu.getId());
    }





    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody MinsuruzhuEntity minsuruzhu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(minsuruzhu);
        //全部更新
        minsuruzhuService.updateById(minsuruzhu);
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids){
        minsuruzhuService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }










}
