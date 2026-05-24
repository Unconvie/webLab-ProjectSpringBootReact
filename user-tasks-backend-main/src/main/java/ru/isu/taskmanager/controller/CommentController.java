package ru.isu.taskmanager.controller;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ru.isu.taskmanager.model.Comment;
import ru.isu.taskmanager.repository.CommentRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CommentController {

    @Autowired
    private CommentRepository commentRepository;

    @GetMapping("/comments/taskId={taskId}")
    public ResponseEntity<List<Comment>> getAllByTask(@PathVariable("taskId") Integer taskId) {
        List<Comment> comments = commentRepository.findByTask_id(taskId);
        return ResponseEntity.ok(comments);
    }

    @GetMapping("/comment/{commentId}")
    public ResponseEntity<Comment> getCommentById(@PathVariable Integer commentId) {
        Comment comment = commentRepository.findById(commentId).orElse(null);
        if (comment == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(comment);
    }

    @PostMapping("/addComment")
    public ResponseEntity<Comment> createComment(@RequestBody Comment comment) {
        comment.setTimestamp(LocalDateTime.now());
        Comment createdComment = commentRepository.save(comment);
        return ResponseEntity.ok(createdComment);
    }

    @PostMapping("/updateComment/{commentId}")
    public ResponseEntity<Comment> updateComment(@PathVariable Integer commentId, @RequestBody Comment newComment) {
        Comment comment = commentRepository.findById(commentId).orElse(null);
        if (comment == null) {
            return ResponseEntity.notFound().build();
        }
        comment.setContent(newComment.getContent());
        commentRepository.save(comment);
        return ResponseEntity.ok(comment);
    }

    @PostMapping("/deleteComment/{commentId}")
    public ResponseEntity<?> deleteComment(@PathVariable Integer commentId) {
        if (commentRepository.existsById(commentId)) {
            commentRepository.deleteById(commentId);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

}
