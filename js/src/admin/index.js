import app from 'flarum/admin/app';
import Extend from 'flarum/common/extenders';

const t = (key) => app.translator.trans('ernestdefoe-cuecard.admin.permissions.' + key);

// No settings: macros are written and managed from the forum's composer.
export const extend = [
  new Extend.Admin()
    .permission(() => ({ icon: 'fas fa-layer-group', label: t('use'), permission: 'ernestdefoe-cuecard.use' }), 'reply')
    .permission(() => ({ icon: 'far fa-floppy-disk', label: t('save_personal'), permission: 'ernestdefoe-cuecard.savePersonal' }), 'reply')
    .permission(() => ({ icon: 'fas fa-layer-group', label: t('manage_global'), permission: 'ernestdefoe-cuecard.manageGlobal' }), 'moderate'),
];
