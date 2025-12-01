import React from 'react';

const TaskCard = () => {
    return (
        <div className="taskWrapper">
            <div className="taskHeading">qwe</div>
            <div className="taskDescription">qwe</div>
            <hr/>
            <label className="completed form-check"><input data-item-id="2" type="checkbox"
                                                           className="form-check-input"/><span>Завершено ?</span></label>
            <hr/>
            <button className="btn btn-danger delete-btn" data-item-id="2">Удалить</button>
        </div>
    );
};

export default TaskCard;