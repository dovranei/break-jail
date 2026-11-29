
const repoDocs: string[] = [];

repoDocs.push("README.md");
repoDocs.push("CONTRIBUTING.md");
repoDocs.push("SECURITY.md");

repoDocs.sort();

for (const doc of repoDocs) {
    console.log(`[*] Found: ${doc}`);
}

console.log("[+] Initial scan complete.");
