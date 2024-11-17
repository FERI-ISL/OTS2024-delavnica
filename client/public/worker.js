import { pipeline } from '@xenova/transformers';

class MySummarizationPipeline {
    static task = 'summarization';
    static model = 'avisena/bart-base-job-info-summarizer';
    static instance = null;

    static async getInstance(progress_callback = null) {
        if (this.instance === null) {
            this.instance = pipeline(this.task, this.model, { progress_callback });
        }

        return this.instance;
    }
}

// listen for messages from the main thread
self.addEventListener('message', async (event) => {
    const { data } = event;

    console.log('Worker message', data);

    if (data.type === 'summarize') {
        const { text } = data;

        const pipeline = await MySummarizationPipeline.getInstance((progress) => {
            self.postMessage({ type: 'progress', progress });
        });

        const result = await pipeline(text);

        self.postMessage({ type: 'result', result });
    }
});