module.exports = {
  networks: {
    test: {
      network_id: "*",
      host: "127.0.0.1",
      port: 8545,
      network_id: "*",
    }
  },

  mocha: {
  },

  compilers: {
    solc: {
      version: "0.6.12",
      settings: {
       optimizer: {
         enabled: true,
         runs: 200
       }
      }
    }
  }
};
