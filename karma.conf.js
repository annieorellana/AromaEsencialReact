const webpack = require('webpack');

module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],

    files: [
      'src/__tests__/**/*.test.js'
    ],

    preprocessors: {
      'src/__tests__/**/*.test.js': ['webpack']
    },

    webpack: {
      mode: 'development',

      // Los servicios leen process.env.REACT_APP_API_URL. En el navegador
      // (Karma) esa variable debe sustituirse en tiempo de compilación.
      plugins: [
        new webpack.DefinePlugin({
          'process.env': JSON.stringify({
            NODE_ENV: 'test',
            REACT_APP_API_URL: 'http://localhost:8080/api/v1'
          })
        })
      ],

      module: {
        rules: [
          {
            test: /\.jsx?$/,
            exclude: /node_modules/,
            use: {
              loader: 'babel-loader',
              options: {
                presets: [
                  '@babel/preset-env',
                  '@babel/preset-react'
                ],
                plugins: [
                  [
                    'babel-plugin-istanbul',
                    {
                      exclude: [
                        'src/__tests__/**'
                      ]
                    }
                  ]
                ]
              }
            }
          }
        ]
      },

      resolve: {
        extensions: ['.js', '.jsx']
      }
    },

    reporters: [
      'progress',
      'coverage'
    ],

    coverageReporter: {
      dir: 'coverage',

      reporters: [
        {
          type: 'text-summary'
        },
        {
          type: 'html',
          subdir: 'html'
        }
      ]
    },

    browsers: ['ChromeHeadless'],

    singleRun: true
  });
};