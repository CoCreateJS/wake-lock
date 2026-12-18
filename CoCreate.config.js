module.exports = {
    organizationId: "",
    key: "",
    host: "",
    sources: [
        {
            array: "files",
            object: {
                name: "index.html",
                path: "/docs/wake-lock",
                pathname: "/docs/wake-lock/index.html",
                src: "{{./docs/index.html}}",
                host: ["CoCreateJS.com", "general.CoCreateJS.com"],
                directory: "wake-lock",
                "content-type": "{{content-type}}",
                public: "true"
            }
        }
    ]
};
