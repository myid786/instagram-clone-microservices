package com.instagram.engagement_service.controller;

import com.instagram.engagement_service.entity.CommentEntity;
import com.instagram.engagement_service.entity.LikeEntity;
import com.instagram.engagement_service.repository.CommentRepository;
import com.instagram.engagement_service.repository.LikeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/engagement")
public class EngagementController {
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;

    public EngagementController(LikeRepository likeRepository, CommentRepository commentRepository) {
        this.likeRepository = likeRepository;
        this.commentRepository = commentRepository;
    }

    @PostMapping("/likes/toggle")
    public ResponseEntity<Map<String, Boolean>> toggleLike(@RequestBody LikeEntity payload) {
        return likeRepository.findByPostIdAndUserId(payload.getPostId(), payload.getUserId())
                .map(existing -> {
                    likeRepository.delete(existing);
                    return ResponseEntity.ok(Map.of("liked", false));
                })
                .orElseGet(() -> {
                    likeRepository.save(payload);
                    return ResponseEntity.ok(Map.of("liked", true));
                });
    }

    @GetMapping("/likes/{postId}")
    public ResponseEntity<List<LikeEntity>> getLikes(@PathVariable Long postId) {
        return ResponseEntity.ok(likeRepository.findByPostId(postId));
    }

    @PostMapping("/comments")
    public ResponseEntity<CommentEntity> addComment(@RequestBody CommentEntity comment) {
        return ResponseEntity.ok(commentRepository.save(comment));
    }

    @GetMapping("/comments/{postId}")
    public ResponseEntity<List<CommentEntity>> getComments(@PathVariable Long postId) {
        return ResponseEntity.ok(commentRepository.findByPostIdOrderByCreatedAtDesc(postId));
    }

    @DeleteMapping("/comments/{commentId}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long commentId) {
        commentRepository.deleteById(commentId);
        return ResponseEntity.noContent().build();
    }
}
