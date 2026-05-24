
const { createApp } = Vue;

createApp({

    data(){

        return{

            search:'',

            newTask:{
                title:'',
                description:''
            },

            tasks:[

                {
                    id:1,
                    title:'Design Dashboard',
                    description:'Create admin dashboard UI',
                    status:'Todo'
                },

                {
                    id:2,
                    title:'Build Login Page',
                    description:'Responsive login page',
                    status:'Doing'
                },

                {
                    id:3,
                    title:'Deploy Website',
                    description:'Upload project online',
                    status:'Done'
                }

            ]
        }
    },

    methods:{

        addTask(){

            if(
                this.newTask.title === '' ||
                this.newTask.description === ''
            ){
                return;
            }

            this.tasks.push({

                id:Date.now(),

                title:this.newTask.title,

                description:this.newTask.description,

                status:'Todo'

            });

            this.newTask.title = '';
            this.newTask.description = '';
        },

        moveTask(task,status){

            task.status = status;
        },

        deleteTask(id){

            this.tasks = this.tasks.filter(task => task.id !== id);
        },

        filteredTasks(status){

            return this.tasks.filter(task => {

                return (
                    task.status === status &&
                    task.title
                    .toLowerCase()
                    .includes(this.search.toLowerCase())
                )

            })
        }

    }

}).mount('#app');