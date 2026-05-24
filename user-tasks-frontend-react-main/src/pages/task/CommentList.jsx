import React, { useState, useEffect } from 'react';
import http from "../../http-common";

const CommentList = ({ taskId, user }) => {
    const [comments, setComments] = useState([]);
    const [content, setContent] = useState("");

    useEffect(() => {
        http.get("/comments/taskId=" + taskId)
            .then(response => {
                setComments(response.data);
            })
            .catch(e => {
                console.log(e);
            });
    }, [taskId]);

    function handleAdd(event) {
        event.preventDefault();
        var data = {
            task_id: taskId,
            user_id: user.id,
            content: content
        };
        http.post("/addComment", data)
            .then(() => {
                setContent("");
                http.get("/comments/taskId=" + taskId)
                    .then(response => {
                        setComments(response.data);
                    })
                    .catch(e => {
                        console.log(e);
                    });
            })
            .catch(e => {
                console.log(e);
            });
    }

    function updateComment(id) {
        var text = prompt("Новый текст комментария");
        if (text != null && text !== "") {
            http.post("/updateComment/" + id, { content: text })
                .then(() => {
                    http.get("/comments/taskId=" + taskId)
                        .then(response => {
                            setComments(response.data);
                        })
                        .catch(e => {
                            console.log(e);
                        });
                })
                .catch(e => {
                    console.log(e);
                });
        }
    }

    function deleteComment(id) {
        http.post("/deleteComment/" + id)
            .then(() => {
                http.get("/comments/taskId=" + taskId)
                    .then(response => {
                        setComments(response.data);
                    })
                    .catch(e => {
                        console.log(e);
                    });
            })
            .catch(e => {
                console.log(e);
            });
    }

    return (
        <div className="mt-3">
            <h5>Комментарии</h5>
            <form onSubmit={handleAdd}>
                <div className="form-group mb-2">
                    <input
                        type="text"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Комментарий"
                        className="form-control"
                    />
                </div>
                <input type="submit" value="Добавить" className="btn btn-success"/>
            </form>
            <div className="list-group mt-2">
                {comments.map((comment, i) => (
                    <div key={comment.id} className="list-group-item">
                        {i + 1}. {comment.content}
                        <div className="btn-group mt-1">
                            <button type="button" className="btn btn-warning btn-sm" onClick={() => updateComment(comment.id)}>Изменить</button>
                            <button type="button" className="btn btn-danger btn-sm mx-1" onClick={() => deleteComment(comment.id)}>Удалить</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommentList;
