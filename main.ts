import 'dotenv/config';

import { Octokit } from "octokit";
import {ProjectLibertyOrgs} from "./repos";

// https://github.com/octokit/core.js#readme
// https://docs.github.com/en/rest/issues?apiVersion=2022-11-28
const main = async () => {
    console.log("Connecting to the API...");
    const octokit = new Octokit({
        // Personal access token needs only Issues + Metadata access. Create your PAT here:
        // https://github.com/settings/personal-access-tokens
        auth: process.env.LIBERTY_DSNP_GITHUB_TOKEN,
    })

    const org = 'LibertyDSNP';
    for (let repo_name of ProjectLibertyOrgs.LibertyDSNP) {
        const due_on = "2025-12-31T11:59:08Z";
        const state = 'open'

        const description = 'Lock down versions of NPM packages.';
        let title = 'Lock NPM Packages'
        try {
            const milestone_result = await octokit.request(`POST /repos/${org}/${repo_name}/milestones`, {
                title, state, description, due_on,
                headers: {
                    'X-GitHub-Api-Version': '2022-11-28'
                }
            });
            const milestone = milestone_result.data.number;
            if (!milestone || milestone === "0") {
                console.error(JSON.stringify(milestone_result.data));
                continue;
            }
            const body = 'Pin package.lock dependencies to exact versions, i.e. remove any "~" or "^" in front of versions.';
            await octokit.request(`POST /repos/${org}/${repo_name}/issues`, {
                title, state, body, milestone,
            })
        } catch (error) {
            // @ts-ignore
            const msg = error?.message || '';
            if (msg.includes('Resource not accessible by personal access token') ||
                msg.includes('Repository was archived so is read-only.') ||
                msg.includes('Validation Failed')
            ) {
                console.error([repo_name, msg].join(": "));
                continue;
            }
            throw error;
        }
    }
}

main().then(() =>{
    console.log("Done");
}).catch(error => {
    console.error(error);
    process.exit(1);
})
