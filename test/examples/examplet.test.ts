import { example1 } from "@/app/example1";

describe('Get Compliance Table Data From A License Report.', () => {
    it('Hard Coded License Report', (done) => {
        /** Generate a copy of the testing object array. */
  

        /** Test the function. */
        const results = example1();

        // Check the results
        expect(results).toEqual('success');

        // End the test
        done();
    });
});
