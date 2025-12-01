import React from 'react'
import Button from "react-bootstrap/Button";
import styles from './todoitems.module.scss';
import PropTypes from "prop-types";

const SingleItem = ({title,description,onDelete}) => {
    return (
        <div className={styles.taskWrapper}>
            <div className={styles.taskHeading}>{title}</div>
            <div className={styles.taskDescription}>{description}</div>
            {/*<hr/>*/}
            {/*<label className="completed form-check"><input data-item-id="2" type="checkbox"*/}
            {/*                                               className="form-check-input"/><span>Завершено ?</span></label>*/}
            <hr/>
            <Button variant ={'danger'} onClick={onDelete}>Delete</Button>
        </div>
    );
};
SingleItem.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
}

export default SingleItem;