function findBestAnswer(question) {
    const q = question.toLowerCase().trim();
    let bestScore = 0;
    let bestFaq = null;

    for (const faq of faqs) {
        const faqText = faq.question.toLowerCase();

        // Exact match
        if (faqText === q) return faq.answer;

        // Partial match
        let score = 0;
        faqText.split(/\W+/).forEach(word => {
            if (q.includes(word)) score++;
        });

        // Similarity scoring if wording is different
        const sameLetters = faqText.split("").filter(letter => q.includes(letter)).length;
        score += sameLetters / 10;

        if (score > bestScore) {
            bestScore = score;
            bestFaq = faq;
        }
    }

    if (!bestFaq || bestScore < 2) {
        return "❓ I don't have that information yet. Please check the university website: https://www.spmvv.ac.in";
    }

    return bestFaq.answer;
}
