class ToDoList {
    constructor() {
        this.list = document.querySelector('.list');
        this.viewController = new ViewList();
    }

     initList = async () => {
        const tasksRes = await fetch('/tasks/', {method: 'GET', headers: { "Content-Type": "application/json" }, } );

        const tasks = (await tasksRes.json()).data;

        console.log(tasks);
        const htmlTasks = tasks.map((item) => {
            return this.viewController.vievTask({
                id: item._id,
                text: item.text,
                done: item.done
            });
        })

        htmlTasks.map((htmlItem) => {
            this.viewController.renderTask(htmlItem);
        })

        const textarea = document.querySelector('#create_task');
        textarea.addEventListener('input', () => {
          textarea.style.height = 'auto';
          textarea.style.height = textarea.scrollHeight + 'px';
        });

        this.list.addEventListener('click', async (e) => {
            const target = e.target;
            const taskId = target.closest('.task')?.dataset?.id;
            const input = document.getElementById('create_task');

            switch (true) {
                case target.closest('#add_button')?.id === 'add_button':
                    const value = input.value;
                    const taskRes = await fetch('/tasks/', {
                        method: 'POST', 
                        headers: { "Content-Type": "application/json" }, 
                        body: JSON.stringify( { "text": value } )
                    });
                    const task = (await taskRes.json()).data;
                    const html = this.viewController.vievTask({ 
                        id: task._id, 
                        text: task.text,
                        done: task.done
                    });
                    this.viewController.renderTask(html);
                    input.value = '';
                    input.style.height = 'auto';
                    break;

                case target.classList.contains('delete'):
                    const deleteId = await fetch(`/tasks/${taskId}`, {method: 'DELETE'})
                    this.viewController.deleteTask((await deleteId.json()).data);
                    break;

                case target.classList.contains('edit'):
                    this.viewController.renderEditTask(taskId);
                    break;

                case target.classList.contains('save'):
                    const {t_id, valueText, status} = this.viewController.renderSaveTask(taskId);
                    console.log(valueText);
                    const updateText = await fetch(`/tasks/${t_id}/text/${valueText}`, {method: 'PATCH'});
                    console.log((await updateText.json()).data);
                    break;

                case target.type === 'checkbox':
                    const updateStatus = await fetch(`/tasks/${taskId}/done/${target.checked}`, {method: 'PATCH'});
                    console.log((await updateStatus.json()).data);
                    break;

                case target.closest('#delete_all_button')?.id === 'delete_all_button':
                    const deleteAll = await fetch(`/tasks/`, {method: 'DELETE'})
                    const tasks = this.list.querySelector('.tasks');
                    tasks.innerHTML = '';
                    console.log((await deleteAll.json()).data)
                    break;

                default:
                    break;
            }
        })
    }
}