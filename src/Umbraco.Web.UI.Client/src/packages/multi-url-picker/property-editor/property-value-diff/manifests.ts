import { UMB_MULTI_URL_PICKER_PROPERTY_EDITOR_VALUE_TYPE } from '../value-type/constants.js';

export const manifests: Array<UmbExtensionManifest> = [
	{
		type: 'propertyValueDiff',
		name: 'Multi URL Picker Value Diff',
		alias: 'Umb.PropertyValueDiff.MultiUrlPicker',
		api: () => import('./multi-url-picker-property-value-diff.api.js'),
		forEditorAlias: UMB_MULTI_URL_PICKER_PROPERTY_EDITOR_VALUE_TYPE,
	},
];
