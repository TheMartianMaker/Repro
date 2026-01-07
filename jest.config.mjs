import nextJest from 'next/jest.js';

/** @type {import('jest').Config} */

const jestConfig = nextJest({ dir: './' })
const config = {
    clearMocks: true,

    coverageProvider: 'v8',
    testEnvironment: 'jsdom',

    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/$1',
        '^(\\.{1,2}/.*)\\.js$': '$1',
        '^(\\.{1,2}/.*)\\.jsx$': '$1'

    },
    testMatch: [
        "**/test/**/*.[jt]s?(x)",
     
    ],
    transform: {},
};

export default jestConfig(config);
