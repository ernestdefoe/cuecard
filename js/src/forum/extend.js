import Extend from 'flarum/common/extenders';
import Macro from '../common/Macro';

export default [
  new Extend.Store().add('cuecard-macros', Macro),

  new Extend.Model(Macro)
    .attribute('title')
    .attribute('content')
    .attribute('isGlobal')
    .attribute('lock')
    .attribute('tagIds')
    .attribute('replaceTags')
    .attribute('bestAnswer')
    .attribute('canEdit')
    .hasMany('groups'),
];
