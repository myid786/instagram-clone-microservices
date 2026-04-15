package com.instagram.engagement_service.repository;

import com.instagram.engagement_service.entity.LikeEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LikeRepository extends JpaRepository<LikeEntity, Long> {
    Optional<LikeEntity> findByPostIdAndUserId(Long postId, Long userId);
    List<LikeEntity> findByPostId(Long postId);
}