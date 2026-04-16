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

import com.entity.MinsutuifangEntity;
import com.entity.view.MinsutuifangView;

import com.service.MinsutuifangService;
import com.utils.PageUtils;
import com.utils.R;
import com.utils.MPUtil;
import com.utils.MapUtils;
import com.utils.CommonUtil;
import java.io.IOException;

/**
 * 民宿退房
 * 后端接口
 * @author 
 * @email 
 * @date 2026-03-01 00:04:19
 */
@RestController
@RequestMapping("/minsutuifang")
public class MinsutuifangController {
    @Autowired
    private MinsutuifangService minsutuifangService;










    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,MinsutuifangEntity minsutuifang,
		HttpServletRequest request){
		String tableName = request.getSession().getAttribute("tableName").toString();
		if(tableName.equals("shangjia")) {
			minsutuifang.setShangjiazhanghao((String)request.getSession().getAttribute("username"));
		}
		if(tableName.equals("yonghu")) {
			minsutuifang.setZhanghao((String)request.getSession().getAttribute("username"));
		}
        //设置查询条件
        EntityWrapper<MinsutuifangEntity> ew = new EntityWrapper<MinsutuifangEntity>();


        //查询结果
		PageUtils page = minsutuifangService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, minsutuifang), params), params));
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
    public R list(@RequestParam Map<String, Object> params,MinsutuifangEntity minsutuifang,
                @RequestParam(required = false) Double jiagestart,
                @RequestParam(required = false) Double jiageend,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date tuifangshijianstart,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date tuifangshijianend,
                @RequestParam(required = false) Double ruzhutianshustart,
                @RequestParam(required = false) Double ruzhutianshuend,
		HttpServletRequest request){
        //设置查询条件
        EntityWrapper<MinsutuifangEntity> ew = new EntityWrapper<MinsutuifangEntity>();
        if(jiagestart!=null) ew.ge("jiage", jiagestart);
        if(jiageend!=null) ew.le("jiage", jiageend);
        if(tuifangshijianstart!=null) ew.ge("tuifangshijian", tuifangshijianstart);
        if(tuifangshijianend!=null) ew.le("tuifangshijian", tuifangshijianend);
        if(ruzhutianshustart!=null) ew.ge("ruzhutianshu", ruzhutianshustart);
        if(ruzhutianshuend!=null) ew.le("ruzhutianshu", ruzhutianshuend);

        //查询结果
		PageUtils page = minsutuifangService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, minsutuifang), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }




	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( MinsutuifangEntity minsutuifang){
       	EntityWrapper<MinsutuifangEntity> ew = new EntityWrapper<MinsutuifangEntity>();
      	ew.allEq(MPUtil.allEQMapPre( minsutuifang, "minsutuifang"));
        return R.ok().put("data", minsutuifangService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(MinsutuifangEntity minsutuifang){
        EntityWrapper< MinsutuifangEntity> ew = new EntityWrapper< MinsutuifangEntity>();
 		ew.allEq(MPUtil.allEQMapPre( minsutuifang, "minsutuifang"));
		MinsutuifangView minsutuifangView =  minsutuifangService.selectView(ew);
		return R.ok("查询民宿退房成功").put("data", minsutuifangView);
    }

    /**
     * 后台详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        MinsutuifangEntity minsutuifang = minsutuifangService.selectById(id);
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(minsutuifang,deSens);
        return R.ok().put("data", minsutuifang);
    }

    /**
     * 前台详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        MinsutuifangEntity minsutuifang = minsutuifangService.selectById(id);
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(minsutuifang,deSens);
        return R.ok().put("data", minsutuifang);
    }




    /**
     * 后台保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody MinsutuifangEntity minsutuifang, HttpServletRequest request){
        //ValidatorUtils.validateEntity(minsutuifang);
        minsutuifangService.insert(minsutuifang);
        return R.ok().put("data",minsutuifang.getId());
    }

    /**
     * 前台保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody MinsutuifangEntity minsutuifang, HttpServletRequest request){
        //ValidatorUtils.validateEntity(minsutuifang);
        minsutuifangService.insert(minsutuifang);
        return R.ok().put("data",minsutuifang.getId());
    }





    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody MinsutuifangEntity minsutuifang, HttpServletRequest request){
        //ValidatorUtils.validateEntity(minsutuifang);
        //全部更新
        minsutuifangService.updateById(minsutuifang);
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids){
        minsutuifangService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }










}
