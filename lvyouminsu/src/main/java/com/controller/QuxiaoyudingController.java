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

import com.entity.QuxiaoyudingEntity;
import com.entity.view.QuxiaoyudingView;

import com.service.QuxiaoyudingService;
import com.utils.PageUtils;
import com.utils.R;
import com.utils.MPUtil;
import com.utils.MapUtils;
import com.utils.CommonUtil;
import java.io.IOException;

/**
 * 取消预订
 * 后端接口
 * @author 
 * @email 
 * @date 2026-03-01 00:04:18
 */
@RestController
@RequestMapping("/quxiaoyuding")
public class QuxiaoyudingController {
    @Autowired
    private QuxiaoyudingService quxiaoyudingService;










    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,QuxiaoyudingEntity quxiaoyuding,
		HttpServletRequest request){
		String tableName = request.getSession().getAttribute("tableName").toString();
		if(tableName.equals("shangjia")) {
			quxiaoyuding.setShangjiazhanghao((String)request.getSession().getAttribute("username"));
		}
		if(tableName.equals("yonghu")) {
			quxiaoyuding.setZhanghao((String)request.getSession().getAttribute("username"));
		}
        //设置查询条件
        EntityWrapper<QuxiaoyudingEntity> ew = new EntityWrapper<QuxiaoyudingEntity>();


        //查询结果
		PageUtils page = quxiaoyudingService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, quxiaoyuding), params), params));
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
    public R list(@RequestParam Map<String, Object> params,QuxiaoyudingEntity quxiaoyuding,
                @RequestParam(required = false) Double jiagestart,
                @RequestParam(required = false) Double jiageend,
                @RequestParam(required = false) Double ruzhutianshustart,
                @RequestParam(required = false) Double ruzhutianshuend,
                @RequestParam(required = false) Double dingdanjinestart,
                @RequestParam(required = false) Double dingdanjineend,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd HH:mm:ss") Date quxiaoshijianstart,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd HH:mm:ss") Date quxiaoshijianend,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date startdatestart,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date startdateend,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date enddatestart,
                @RequestParam(required = false) @DateTimeFormat(pattern="yyyy-MM-dd") Date enddateend,
		HttpServletRequest request){
        //设置查询条件
        EntityWrapper<QuxiaoyudingEntity> ew = new EntityWrapper<QuxiaoyudingEntity>();
        if(jiagestart!=null) ew.ge("jiage", jiagestart);
        if(jiageend!=null) ew.le("jiage", jiageend);
        if(ruzhutianshustart!=null) ew.ge("ruzhutianshu", ruzhutianshustart);
        if(ruzhutianshuend!=null) ew.le("ruzhutianshu", ruzhutianshuend);
        if(dingdanjinestart!=null) ew.ge("dingdanjine", dingdanjinestart);
        if(dingdanjineend!=null) ew.le("dingdanjine", dingdanjineend);
        if(quxiaoshijianstart!=null) ew.ge("quxiaoshijian", quxiaoshijianstart);
        if(quxiaoshijianend!=null) ew.le("quxiaoshijian", quxiaoshijianend);
        if(startdatestart!=null) ew.ge("startdate", startdatestart);
        if(startdateend!=null) ew.le("startdate", startdateend);
        if(enddatestart!=null) ew.ge("enddate", enddatestart);
        if(enddateend!=null) ew.le("enddate", enddateend);

        //查询结果
		PageUtils page = quxiaoyudingService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, quxiaoyuding), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }




	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( QuxiaoyudingEntity quxiaoyuding){
       	EntityWrapper<QuxiaoyudingEntity> ew = new EntityWrapper<QuxiaoyudingEntity>();
      	ew.allEq(MPUtil.allEQMapPre( quxiaoyuding, "quxiaoyuding"));
        return R.ok().put("data", quxiaoyudingService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(QuxiaoyudingEntity quxiaoyuding){
        EntityWrapper< QuxiaoyudingEntity> ew = new EntityWrapper< QuxiaoyudingEntity>();
 		ew.allEq(MPUtil.allEQMapPre( quxiaoyuding, "quxiaoyuding"));
		QuxiaoyudingView quxiaoyudingView =  quxiaoyudingService.selectView(ew);
		return R.ok("查询取消预订成功").put("data", quxiaoyudingView);
    }

    /**
     * 后台详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        QuxiaoyudingEntity quxiaoyuding = quxiaoyudingService.selectById(id);
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(quxiaoyuding,deSens);
        return R.ok().put("data", quxiaoyuding);
    }

    /**
     * 前台详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        QuxiaoyudingEntity quxiaoyuding = quxiaoyudingService.selectById(id);
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(quxiaoyuding,deSens);
        return R.ok().put("data", quxiaoyuding);
    }




    /**
     * 后台保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody QuxiaoyudingEntity quxiaoyuding, HttpServletRequest request){
        //ValidatorUtils.validateEntity(quxiaoyuding);
        quxiaoyudingService.insert(quxiaoyuding);
        return R.ok().put("data",quxiaoyuding.getId());
    }

    /**
     * 前台保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody QuxiaoyudingEntity quxiaoyuding, HttpServletRequest request){
        //ValidatorUtils.validateEntity(quxiaoyuding);
        quxiaoyudingService.insert(quxiaoyuding);
        return R.ok().put("data",quxiaoyuding.getId());
    }





    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody QuxiaoyudingEntity quxiaoyuding, HttpServletRequest request){
        //ValidatorUtils.validateEntity(quxiaoyuding);
        //全部更新
        quxiaoyudingService.updateById(quxiaoyuding);
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids){
        quxiaoyudingService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }










}
