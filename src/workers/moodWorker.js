import { pipeline, env } from '@xenova/transformers';

// Skip local model check since we want it to fetch from HF Hub
env.allowLocalModels = false;
env.useBrowserCache = true;

class PipelineSingleton {
    static task = 'text-classification';
    // Using a lightweight emotion classification model
    static model = 'Xenova/bert-base-multilingual-uncased-sentiment'; // Fallback
    static instance = null;

    static async getInstance(progress_callback = null) {
        if (this.instance === null) {
            // We use a general sentiment/emotion model if possible. 
            // For this demo, let's use Xenova/distilbert-base-uncased-finetuned-sst-2-english or Xenova/bhadresh-savani-distilroberta-base-emotion
            // Using an emotion specific model:
            this.instance = pipeline(this.task, 'Xenova/distilroberta-base-emotion', { progress_callback });
        }
        return this.instance;
    }
}

// Listen for messages from the main thread
self.addEventListener('message', async (event) => {
    // Retrieve the text to classify
    const text = event.data.text;

    // Load pipeline
    let classifier = await PipelineSingleton.getInstance(x => {
        // We can send progress updates back to the main thread
        self.postMessage({ status: 'progress', ...x });
    });

    try {
        // Perform classification
        // We want top k results
        let output = await classifier(text, { topk: 5 });
        
        // Send the output back to the main thread
        self.postMessage({ status: 'complete', output });
    } catch (error) {
        self.postMessage({ status: 'error', error: error.message });
    }
});
