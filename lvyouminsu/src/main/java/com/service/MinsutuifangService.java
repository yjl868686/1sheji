package com.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.utils.PageUtils;
import com.entity.MinsutuifangEntity;
import java.util.List;
import java.util.Map;
import com.entity.vo.MinsutuifangVO;
import org.apache.ibatis.annotations.Param;
import com.entity.view.MinsutuifangView;


/**
 * 民宿退房
 *
 * @author 
 * @email 
 * @date 2026-03-01 00:04:19
 */
public interface MinsutuifangService extends IService<MinsutuifangEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<MinsutuifangVO> selectListVO(Wrapper<MinsutuifangEntity> wrapper);
   	
   	MinsutuifangVO selectVO(@Param("ew") Wrapper<MinsutuifangEntity> wrapper);
   	
   	List<MinsutuifangView> selectListView(Wrapper<MinsutuifangEntity> wrapper);
   	
   	MinsutuifangView selectView(@Param("ew") Wrapper<MinsutuifangEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<MinsutuifangEntity> wrapper);

   	

}

