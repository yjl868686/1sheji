package com.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.impl.ServiceImpl;
import com.utils.PageUtils;
import com.utils.Query;


import com.dao.MinsutuifangDao;
import com.entity.MinsutuifangEntity;
import com.service.MinsutuifangService;
import com.entity.vo.MinsutuifangVO;
import com.entity.view.MinsutuifangView;

@Service("minsutuifangService")
public class MinsutuifangServiceImpl extends ServiceImpl<MinsutuifangDao, MinsutuifangEntity> implements MinsutuifangService {
	
	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<MinsutuifangEntity> page = this.selectPage(
                new Query<MinsutuifangEntity>(params).getPage(),
                new EntityWrapper<MinsutuifangEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<MinsutuifangEntity> wrapper) {
		  Page<MinsutuifangView> page =new Query<MinsutuifangView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}

    
    @Override
	public List<MinsutuifangVO> selectListVO(Wrapper<MinsutuifangEntity> wrapper) {
 		return baseMapper.selectListVO(wrapper);
	}
	
	@Override
	public MinsutuifangVO selectVO(Wrapper<MinsutuifangEntity> wrapper) {
 		return baseMapper.selectVO(wrapper);
	}
	
	@Override
	public List<MinsutuifangView> selectListView(Wrapper<MinsutuifangEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public MinsutuifangView selectView(Wrapper<MinsutuifangEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
