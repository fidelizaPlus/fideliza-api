'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">api documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search">
    <input type="text" placeholder="Type to search">
    <button type="button"
        class="search-input-clear"
        aria-label="Clear search"
        data-search-input-clear>&times;</button>
</div>
` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="architecture.html" data-type="chapter-link">
                                        <span class="icon ion-ios-git-branch"></span>Architecture
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/CampaignModule.html" data-type="entity-link" >CampaignModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' : 'data-bs-target="#xs-controllers-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' :
                                            'id="xs-controllers-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' }>
                                            <li class="link">
                                                <a href="controllers/CampaignController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CampaignController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/DeleteCampaignController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeleteCampaignController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/GetCampaignByIdController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GetCampaignByIdController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/ListCampaignController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ListCampaignController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/PublishCampaignController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PublishCampaignController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/UpdateCampaignController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UpdateCampaignController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' : 'data-bs-target="#xs-injectables-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' :
                                        'id="xs-injectables-links-module-CampaignModule-506d283a7c099cd9ced482bdadc6db66894e254a4e5411aea76aa5dc4358456a22670e604a38c7742d4220c7ef671ef835eebc6ce0a6f07de7d5a6927c073ce8"' }>
                                        <li class="link">
                                            <a href="injectables/ActivateScheduledCampaignsJob.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ActivateScheduledCampaignsJob</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ActivateScheduledService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ActivateScheduledService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/CampaignRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CampaignRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/CreateCampaignService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CreateCampaignService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/DeleteCampaignService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeleteCampaignService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/FinishExpiredCampaignService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FinishExpiredCampaignService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/FinishExpiredCampaignsJob.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FinishExpiredCampaignsJob</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/GetCampaignByIdService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GetCampaignByIdService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ListCampaignService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ListCampaignService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/PublishCampaignService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PublishCampaignService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UpdateCampaignService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UpdateCampaignService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/HealthModule.html" data-type="entity-link" >HealthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' : 'data-bs-target="#xs-controllers-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' :
                                            'id="xs-controllers-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' }>
                                            <li class="link">
                                                <a href="controllers/CustomHealthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CustomHealthController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/HealthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HealthController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/MemoryHealthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MemoryHealthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' : 'data-bs-target="#xs-injectables-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' :
                                        'id="xs-injectables-links-module-HealthModule-d178c61bba7f77ca7cb4bc3b1cc18bc68f886e05c8364dcddb1a04da8c89c590f991184a2a6bcbf446e5fb0446661f896ea23db9612652a41bf7b6b7a84ab240"' }>
                                        <li class="link">
                                            <a href="injectables/DatabaseHealthIndicator.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DatabaseHealthIndicator</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PrismaModule.html" data-type="entity-link" >PrismaModule</a>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PrismaModule-1c093adb111cd22a16df53fe9ceeec1c9ac98a31763744b4d304dc627a541b98073cc06ad4ee74761521b458fde32b41a8b85c70cb355d051fb82fbd2433bec5"' : 'data-bs-target="#xs-injectables-links-module-PrismaModule-1c093adb111cd22a16df53fe9ceeec1c9ac98a31763744b4d304dc627a541b98073cc06ad4ee74761521b458fde32b41a8b85c70cb355d051fb82fbd2433bec5"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PrismaModule-1c093adb111cd22a16df53fe9ceeec1c9ac98a31763744b4d304dc627a541b98073cc06ad4ee74761521b458fde32b41a8b85c70cb355d051fb82fbd2433bec5"' :
                                        'id="xs-injectables-links-module-PrismaModule-1c093adb111cd22a16df53fe9ceeec1c9ac98a31763744b4d304dc627a541b98073cc06ad4ee74761521b458fde32b41a8b85c70cb355d051fb82fbd2433bec5"' }>
                                        <li class="link">
                                            <a href="injectables/PrismaService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PrismaService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UserModule.html" data-type="entity-link" >UserModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' : 'data-bs-target="#xs-controllers-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' :
                                            'id="xs-controllers-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' }>
                                            <li class="link">
                                                <a href="controllers/DeleteClientController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeleteClientController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/DeleteManagerController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeleteManagerController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/LoginController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LoginController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/RefreshTokenController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RefreshTokenController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/RegisterClientController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RegisterClientController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/RegisterManagerController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RegisterManagerController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/SignOutController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SignOutController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/UpdateUsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UpdateUsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' : 'data-bs-target="#xs-injectables-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' :
                                        'id="xs-injectables-links-module-UserModule-ecfc070b546b41c63924d508e72f823e479b4ab0e2c79eb8853da6bf9dcc9182ddd6656525a8a2ab6d1fb51d15421c19152be333437d5e62d6ace6f3fc55e6a5"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/DeleteUserService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeleteUserService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/RefreshTokenService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RefreshTokenService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SignInService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SignInService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SignOutService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SignOutService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SupabaseAuthProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SupabaseAuthProvider</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UpdateUsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UpdateUsersService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UserRepository.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserRepository</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UserService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/CampaignController.html" data-type="entity-link" >CampaignController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/CustomHealthController.html" data-type="entity-link" >CustomHealthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/DeleteCampaignController.html" data-type="entity-link" >DeleteCampaignController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/DeleteClientController.html" data-type="entity-link" >DeleteClientController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/DeleteManagerController.html" data-type="entity-link" >DeleteManagerController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/GetCampaignByIdController.html" data-type="entity-link" >GetCampaignByIdController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/HealthController.html" data-type="entity-link" >HealthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/ListCampaignController.html" data-type="entity-link" >ListCampaignController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/LoginController.html" data-type="entity-link" >LoginController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/MemoryHealthController.html" data-type="entity-link" >MemoryHealthController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/PublishCampaignController.html" data-type="entity-link" >PublishCampaignController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/RefreshTokenController.html" data-type="entity-link" >RefreshTokenController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/RegisterClientController.html" data-type="entity-link" >RegisterClientController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/RegisterManagerController.html" data-type="entity-link" >RegisterManagerController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/SignOutController.html" data-type="entity-link" >SignOutController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UpdateCampaignController.html" data-type="entity-link" >UpdateCampaignController</a>
                                </li>
                                <li class="link">
                                    <a href="controllers/UpdateUsersController.html" data-type="entity-link" >UpdateUsersController</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/AuthDTO.html" data-type="entity-link" >AuthDTO</a>
                            </li>
                            <li class="link">
                                <a href="classes/Campaign.html" data-type="entity-link" >Campaign</a>
                            </li>
                            <li class="link">
                                <a href="classes/CampaignAlreadyExpired.html" data-type="entity-link" >CampaignAlreadyExpired</a>
                            </li>
                            <li class="link">
                                <a href="classes/CampaignMapper.html" data-type="entity-link" >CampaignMapper</a>
                            </li>
                            <li class="link">
                                <a href="classes/CampaignNotDraft.html" data-type="entity-link" >CampaignNotDraft</a>
                            </li>
                            <li class="link">
                                <a href="classes/CampaignNotFound.html" data-type="entity-link" >CampaignNotFound</a>
                            </li>
                            <li class="link">
                                <a href="classes/CampaignStartDateInPast.html" data-type="entity-link" >CampaignStartDateInPast</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateCampaignDTO.html" data-type="entity-link" >CreateCampaignDTO</a>
                            </li>
                            <li class="link">
                                <a href="classes/EmailAlreadyExists.html" data-type="entity-link" >EmailAlreadyExists</a>
                            </li>
                            <li class="link">
                                <a href="classes/Establishment.html" data-type="entity-link" >Establishment</a>
                            </li>
                            <li class="link">
                                <a href="classes/EstablishmentMapper.html" data-type="entity-link" >EstablishmentMapper</a>
                            </li>
                            <li class="link">
                                <a href="classes/FailedSignIn.html" data-type="entity-link" >FailedSignIn</a>
                            </li>
                            <li class="link">
                                <a href="classes/FailedSignOut.html" data-type="entity-link" >FailedSignOut</a>
                            </li>
                            <li class="link">
                                <a href="classes/InformEmail.html" data-type="entity-link" >InformEmail</a>
                            </li>
                            <li class="link">
                                <a href="classes/InformPassword.html" data-type="entity-link" >InformPassword</a>
                            </li>
                            <li class="link">
                                <a href="classes/InvalidCampaignDate.html" data-type="entity-link" >InvalidCampaignDate</a>
                            </li>
                            <li class="link">
                                <a href="classes/InvalidDate.html" data-type="entity-link" >InvalidDate</a>
                            </li>
                            <li class="link">
                                <a href="classes/InvalidEmail.html" data-type="entity-link" >InvalidEmail</a>
                            </li>
                            <li class="link">
                                <a href="classes/InvalidPassword.html" data-type="entity-link" >InvalidPassword</a>
                            </li>
                            <li class="link">
                                <a href="classes/InvalidPasswordLength.html" data-type="entity-link" >InvalidPasswordLength</a>
                            </li>
                            <li class="link">
                                <a href="classes/ManagerNotFound.html" data-type="entity-link" >ManagerNotFound</a>
                            </li>
                            <li class="link">
                                <a href="classes/NotCampaignOwner.html" data-type="entity-link" >NotCampaignOwner</a>
                            </li>
                            <li class="link">
                                <a href="classes/NotManager.html" data-type="entity-link" >NotManager</a>
                            </li>
                            <li class="link">
                                <a href="classes/RefreshTokenDTO.html" data-type="entity-link" >RefreshTokenDTO</a>
                            </li>
                            <li class="link">
                                <a href="classes/RefreshTokenError.html" data-type="entity-link" >RefreshTokenError</a>
                            </li>
                            <li class="link">
                                <a href="classes/RegisterUserDTO.html" data-type="entity-link" >RegisterUserDTO</a>
                            </li>
                            <li class="link">
                                <a href="classes/SameCnpjEstablishment.html" data-type="entity-link" >SameCnpjEstablishment</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateCampaignDTO.html" data-type="entity-link" >UpdateCampaignDTO</a>
                            </li>
                            <li class="link">
                                <a href="classes/UpdateUserDTO.html" data-type="entity-link" >UpdateUserDTO</a>
                            </li>
                            <li class="link">
                                <a href="classes/User.html" data-type="entity-link" >User</a>
                            </li>
                            <li class="link">
                                <a href="classes/UserAlreadyExist.html" data-type="entity-link" >UserAlreadyExist</a>
                            </li>
                            <li class="link">
                                <a href="classes/UserEstablishmentNotFound.html" data-type="entity-link" >UserEstablishmentNotFound</a>
                            </li>
                            <li class="link">
                                <a href="classes/UserMapper.html" data-type="entity-link" >UserMapper</a>
                            </li>
                            <li class="link">
                                <a href="classes/UserNotFound.html" data-type="entity-link" >UserNotFound</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/ActivateScheduledCampaignsJob.html" data-type="entity-link" >ActivateScheduledCampaignsJob</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ActivateScheduledService.html" data-type="entity-link" >ActivateScheduledService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CampaignRepository.html" data-type="entity-link" >CampaignRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CreateCampaignService.html" data-type="entity-link" >CreateCampaignService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CreateEstablishmentService.html" data-type="entity-link" >CreateEstablishmentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DatabaseHealthIndicator.html" data-type="entity-link" >DatabaseHealthIndicator</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DeleteCampaignService.html" data-type="entity-link" >DeleteCampaignService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DeleteUserService.html" data-type="entity-link" >DeleteUserService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/EstablishmentRepository.html" data-type="entity-link" >EstablishmentRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/FinishExpiredCampaignService.html" data-type="entity-link" >FinishExpiredCampaignService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/FinishExpiredCampaignsJob.html" data-type="entity-link" >FinishExpiredCampaignsJob</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GetCampaignByIdService.html" data-type="entity-link" >GetCampaignByIdService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ListCampaignService.html" data-type="entity-link" >ListCampaignService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PrismaService.html" data-type="entity-link" >PrismaService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PublishCampaignService.html" data-type="entity-link" >PublishCampaignService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RefreshTokenService.html" data-type="entity-link" >RefreshTokenService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SignInService.html" data-type="entity-link" >SignInService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SignOutService.html" data-type="entity-link" >SignOutService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SupabaseAuthProvider.html" data-type="entity-link" >SupabaseAuthProvider</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UpdateCampaignService.html" data-type="entity-link" >UpdateCampaignService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UpdateUsersService.html" data-type="entity-link" >UpdateUsersService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserRepository.html" data-type="entity-link" >UserRepository</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserService.html" data-type="entity-link" >UserService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/AuthGuard.html" data-type="entity-link" >AuthGuard</a>
                            </li>
                            <li class="link">
                                <a href="guards/RolesGuard.html" data-type="entity-link" >RolesGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/AuthenticatedRequest.html" data-type="entity-link" >AuthenticatedRequest</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AuthenticatedUser.html" data-type="entity-link" >AuthenticatedUser</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AuthSession.html" data-type="entity-link" >AuthSession</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AuthUser.html" data-type="entity-link" >AuthUser</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CreateAuthUserInput.html" data-type="entity-link" >CreateAuthUserInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CreateCampaignData.html" data-type="entity-link" >CreateCampaignData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CreateUserData.html" data-type="entity-link" >CreateUserData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CreateUserInput.html" data-type="entity-link" >CreateUserInput</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IAuthProvider.html" data-type="entity-link" >IAuthProvider</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICampaignRepository.html" data-type="entity-link" >ICampaignRepository</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ICreateEstablishment.html" data-type="entity-link" >ICreateEstablishment</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IEstablishmentRepository.html" data-type="entity-link" >IEstablishmentRepository</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/InMemoryAuthUser.html" data-type="entity-link" >InMemoryAuthUser</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IUpdateCampaignData.html" data-type="entity-link" >IUpdateCampaignData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IUserRepository.html" data-type="entity-link" >IUserRepository</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SignInInput.html" data-type="entity-link" >SignInInput</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});
