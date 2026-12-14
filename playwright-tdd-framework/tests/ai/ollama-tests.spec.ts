import { AICommons } from "../../commons/ai/ai-commons";
import {test} from "@playwright/test";

test('Olama AI Response Test', async () => {
    test.slow();
    const ai = new AICommons();
    await ai.intializeRequestContext();
    const response = await ai.getResponse("llama3.2:latest","Give me prime numbers between 5 and 25 ?");
    console.log(response);
})