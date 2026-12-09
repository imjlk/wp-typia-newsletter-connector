import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const pluginHeader = readFileSync(
	new URL( '../../wp-typia-newsletter-connector.php', import.meta.url ),
	'utf8'
)
	.split( '\n' )
	.slice( 0, 20 )
	.join( '\n' );
const readmeHeader = readFileSync(
	new URL( '../../readme.txt', import.meta.url ),
	'utf8'
)
	.split( '\n' )
	.slice( 0, 12 )
	.join( '\n' );

test( 'keeps Tested up to in readme.txt only', () => {
	assert.doesNotMatch( pluginHeader, /Tested up to\s*:/i );
	assert.match( readmeHeader, /^Tested up to:\s*7\.2\s*$/m );
} );
