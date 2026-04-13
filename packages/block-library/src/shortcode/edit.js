/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import {
	BlockControls,
	PlainText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	ToolbarButton,
	ToolbarGroup,
	Placeholder,
} from '@wordpress/components';
import { useInstanceId } from '@wordpress/compose';
import { shortcode } from '@wordpress/icons';
import ServerSideRender from '@wordpress/server-side-render';

export default function ShortcodeEdit( { attributes, setAttributes } ) {
	const [ isPreview, setIsPreview ] = useState( false );
	const instanceId = useInstanceId( ShortcodeEdit );
	const inputId = `blocks-shortcode-input-${ instanceId }`;

	return (
		<div { ...useBlockProps() }>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						isActive={ ! isPreview }
						onClick={ () => setIsPreview( false ) }
					>
						{ __( 'Edit' ) }
					</ToolbarButton>
					<ToolbarButton
						isActive={ isPreview }
						onClick={ () => setIsPreview( true ) }
					>
						{ __( 'Preview' ) }
					</ToolbarButton>
				</ToolbarGroup>
			</BlockControls>

			{ isPreview ? (
				<ServerSideRender
					block="core/shortcode"
					attributes={ attributes }
				/>
			) : (
				<Placeholder icon={ shortcode } label={ __( 'Shortcode' ) }>
					<PlainText
						className="blocks-shortcode__textarea"
						id={ inputId }
						value={ attributes.text }
						aria-label={ __( 'Shortcode text' ) }
						placeholder={ __( 'Write shortcode here…' ) }
						onChange={ ( text ) => setAttributes( { text } ) }
					/>
				</Placeholder>
			) }
		</div>
	);
}
