import { UMB_MEDIA_PICKER_PROPERTY_EDITOR_VALUE_TYPE } from '../value-type/constants.js';

export const manifests: Array<UmbExtensionManifest> = [
	{
		type: 'propertyValueDiff',
		name: 'Media Picker Value Diff',
		alias: 'Umb.PropertyValueDiff.MediaPicker',
		api: () => import('./media-picker-property-value-diff.api.js'),
		forEditorAlias: UMB_MEDIA_PICKER_PROPERTY_EDITOR_VALUE_TYPE,
	},
];
