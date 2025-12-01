import * as Yup from "yup";

export const title = Yup.string()
    .min(3,'To0 Short!')
    .max(10,'Too Long!')
    .required('Title is required');

export const description = Yup.string()
    .min(3,'To0 Short!')
    .max(10,'Too Long!')
    .required('Description is required');

export const state = Yup.mixed()
    .oneOf(['done','in_progress','completed'],'Invalid state')
    .required('State is required')

const validationSchema =Yup.object({ title,description,state})

export default validationSchema