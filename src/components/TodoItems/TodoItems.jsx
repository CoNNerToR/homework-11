import SingleItem from "./SingleItem.jsx";
import {Alert, Col, Row} from "react-bootstrap";
import PropTypes from "prop-types";


const TodoItems = ({className, items, onDeleteItem}) => {

    const handleDelete = (id)=> () =>{
        onDeleteItem(id)
    }

    return (
        <Row className={className}>
            {items.length ? items.map( item => <Col key={item.id} xs='4'>
                    <SingleItem {...item} onDelete={handleDelete(item.id)} />
            </Col>) :
                <Alert  variant='info'>
                    No items found.
                </Alert>
            }
        </Row>
    );
};
TodoItems.propTypes = {
    className: PropTypes.string,
    items: PropTypes.array.isRequired,
}

export default TodoItems;