module.exports = {
  apps : [{
    name  : "gbs",
    script: "./gbs-self-hosting/server.js",
    instances: "max",
    exec_mode: "cluster",
    watch: 'false',
    env_production: {
       NODE_ENV: "production",
       PORT: 3000
    },
  }],
};