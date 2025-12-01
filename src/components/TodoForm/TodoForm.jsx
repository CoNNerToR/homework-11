import React from 'react';
import {Formik, useFormik} from 'formik';
import {Form} from "react-bootstrap";
import PropTypes from "prop-types";
import * as Yup from 'yup';
import validationSchema from "./validationSchema.js";
import Input from '../Form/Input';

const TodoForm = ({onSubmit,onDeleteAll}) => {

    const formik = useFormik({
        initialValues: {
            title: '',
            description: '',
            state:''
        },
        onSubmit: values => {
            onSubmit(values)
            formik.resetForm()
        },
        validationSchema,
    });


    return (
        <Form onSubmit={formik.handleSubmit}>
            <Input
                className='mb-3'
                label='Title'
                type="text"
                placeholder="Ttle"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isTouched = {formik.touched.title}
                error = {formik.errors.title}
            />

            <Form.Group className="mb-3" controlId="form_state">
                <Form.Label column='sm'>State</Form.Label>
                <Form.Select
                    value={formik.values.state}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    name="state"
                >
                    <option>Open this select menu</option>
                    <option value="done">Done</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                </Form.Select>
                {formik.touched.state && formik.errors.state ? (
                    <div className='text-danger'>{formik.errors.state}</div>
                ) : null}
            </Form.Group>

            <Input
                className='mb-3'
                type="text"
                placeholder="Description"
                name="description"
                as="textarea"
                cols='30'
                rows='10'
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isTouched = {formik.touched.description}
                error = {formik.errors.description}
            />

            <div className="d-flex justify-content-between">
                <div className='d-flex gap-2'>
                    <input
                        type="submit"
                        className="btn btn-primary"
                        value="Create Task!"
                        disabled={!formik.isValid}
                    />
                    <input type="reset" value="Clear form" className="btn btn-warning" onClick={()=>formik.resetForm()} />
                </div>
                <button type="button" className="btn btn-danger remove-all" onClick={onDeleteAll}>Delete</button>
            </div>
        </Form>
    );
};

TodoForm.propTypes = {
    onSubmit: PropTypes.func.isRequired
}
export default TodoForm;