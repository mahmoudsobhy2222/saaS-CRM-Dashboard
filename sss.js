const { createApp } = Vue;

createApp({

    data() {

        return {

            search: "",

            customers: [

                {
                    id: 1,
                    name: "Mahmoud Sobhy",
                    email: "mahmoud@gmail.com",
                    status: "Active"
                },

                {
                    id: 2,
                    name: "Ahmed Ali",
                    email: "ahmed@gmail.com",
                    status: "Inactive"
                },

                {
                    id: 3,
                    name: "Sara Mohamed",
                    email: "sara@gmail.com",
                    status: "Active"
                },

                {
                    id: 4,
                    name: "Omar Khaled",
                    email: "omar@gmail.com",
                    status: "Inactive"
                },

                {
                    id: 5,
                    name: "Mona Adel",
                    email: "mona@gmail.com",
                    status: "Active"
                }

            ]

        }

    },

    computed: {

        filteredCustomers() {

            return this.customers.filter(customer => {

                return customer.name
                .toLowerCase()
                .includes(this.search.toLowerCase());

            });

        }

    }

}).mount("#app");