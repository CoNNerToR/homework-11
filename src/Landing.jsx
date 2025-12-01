import {Container, Row, Col} from 'react-bootstrap'
import Heading from "./components/UI/Heading";
import TodoForm from "./components/TodoForm";
import TodoItems from "./components/TodoItems";
import {useEffect, useState} from "react";
import {cloneDeep} from "lodash";
import {TODO_ITEMS_KEY} from "./constants/keys.js";

function Landing() {

    const [items, setItems] = useState(JSON.parse(localStorage.getItem(TODO_ITEMS_KEY)) || []);

    useEffect(() => {
        const itemsToJson = JSON.stringify(items);
        const lsData = localStorage.getItem(TODO_ITEMS_KEY);
        if(itemsToJson === lsData) return;

        localStorage.setItem(TODO_ITEMS_KEY, itemsToJson);
    },[items]);


    const submitHandler = (values) => {
        const currentId = items.length ? items.at(0).id + 1 : 1;
        const itemToAdd = {...values,id: currentId};
        const itemCopy = cloneDeep([itemToAdd,...items]);
        setItems(itemCopy);
    }

const handleDeleteAll =() =>{
        setItems([]);
}
const handleDeleteItem = (id) => {
        const itemCopy = cloneDeep(items);
        const filteredItems = itemCopy.filter(item => item.id !== id);
        setItems(filteredItems);
}

    return (
        <main>
            <Heading type='h1' title='TODO LIST' className='text-center mt-5 mb-5'/>
            <Container>
                <Row>
                    <Col sm={4}>
                       <TodoForm onSubmit={submitHandler} onDeleteAll = {handleDeleteAll}/>
                    </Col>
                    <Col sm={8}>
                        <TodoItems items={items} onDeleteItem={handleDeleteItem} />
                    </Col>
                </Row>
            </Container>
        </main>
    )
}

export default Landing
