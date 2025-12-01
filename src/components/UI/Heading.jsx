import React from 'react';
import PropTypes from "prop-types";
import cn from "classnames";

const headingTypes = {
    h1: (data,className) =><h1 className={className}>{data}</h1>,
    h2: (data,className) =><h2 className={className}>{data}</h2>,
    h3: (data,className) =><h3 className={className}>{data}</h3>,
    h4: (data,className) =><h4 className={className}>{data}</h4>,
    h5: (data,className) =><h5 className={className}>{data}</h5>,
    h6: (data,className) =><h6 className={className}>{data}</h6>,

    superSmall: (data) =><p className={cn('super-small-heading',className)}>{data}</p>,
}

const Heading = ({type,title,className}) => {
    return (
        headingTypes[type](title,className)
    );
};
Heading.propTypes = {
    type: PropTypes.oneOf(Object.keys(headingTypes)).isRequired,
    title: PropTypes.string.isRequired,
    className: PropTypes.string,
}

export default Heading;