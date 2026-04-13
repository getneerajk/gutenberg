<?php
/**
 * Server-side rendering of the `core/shortcode` block.
 *
 * @package WordPress
 */

/**
 * Renders the `core/shortcode` block on the server.
 *
 * Executes the shortcode and returns the rendered output.
 * When called via ServerSideRender in the editor, uses the
 * shortcode attribute directly. On the frontend, falls back
 * to wpautop() on the saved block content.
 *
 * @since 5.0.0
 * @since 6.x.0 Added server-side rendering support for editor preview.
 *
 * @param array  $attributes The block attributes.
 * @param string $content    The block content.
 *
 * @return string Returns the rendered shortcode output.
 */
function render_block_core_shortcode( $attributes, $content ) {
	if ( ! empty( $attributes['text'] ) ) {
		return wpautop( do_shortcode( $attributes['text'] ) );
	}
	return wpautop( $content );
}

/**
 * Registers the `core/shortcode` block on server.
 *
 * @since 5.0.0
 */
function register_block_core_shortcode() {
	register_block_type_from_metadata(
		__DIR__ . '/shortcode',
		array(
			'render_callback' => 'render_block_core_shortcode',
		)
	);
}
add_action( 'init', 'register_block_core_shortcode' );