// Companies whose open jobs we read. system | name on the board | company. g Greenhouse, a Ashby, l Lever. A board that does not answer is skipped.
module.exports = `g|anthropic|Anthropic
a|openai|OpenAI
g|spacex|SpaceX
g|andurilindustries|Anduril
g|figureai|Figure
g|deepmind|Google DeepMind
g|scaleai|Scale AI
g|databricks|Databricks
g|stripe|Stripe
g|airbnb|Airbnb
g|figma|Figma
g|discord|Discord
g|reddit|Reddit
g|duolingo|Duolingo
g|coinbase|Coinbase
g|cloudflare|Cloudflare
g|datadog|Datadog
g|gitlab|GitLab
g|robinhood|Robinhood
g|roblox|Roblox
g|samsara|Samsara
g|lyft|Lyft
g|janestreet|Jane Street
g|neuralink|Neuralink
g|nuro|Nuro
a|notion|Notion
a|ramp|Ramp
a|linear|Linear
a|cursor|Cursor
a|perplexity|Perplexity
a|elevenlabs|ElevenLabs
a|replit|Replit
a|cohere|Cohere
a|harvey|Harvey
l|palantir|Palantir
l|mistral|Mistral AI
l|spotify|Spotify
l|shieldai|Shield AI
l|zoox|Zoox`.split('\n').map(l => l.split('|'));
