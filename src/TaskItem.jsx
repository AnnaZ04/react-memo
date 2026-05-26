import {memo} from 'react';

const TaskItem = memo (({text}) => {
    console.log('Рендер ITEM:', text);

    return (
        <p style={{margin:'5px 0'}}>
            {text}
        </p>
    );
});

export default TaskItem;