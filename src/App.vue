<template>
 <div class="app-wrapper">
    <!--begin::Header-->
    <nav class="app-header navbar navbar-expand bg-body">
      <!--begin::Container-->
      <div class="container-fluid">
        <!--begin::Start Navbar Links-->
        <ul class="navbar-nav">
          <li class="nav-item">
            <a class="nav-link" data-lte-toggle="sidebar" href="#" role="button">
              <i class="bi bi-list"></i>
            </a>
          </li>
          <li class="nav-item d-none d-md-block"><router-link to="/book" class="nav-link">Book</router-link></li>
          <li class="nav-item d-none d-md-block"><a href="#" class="nav-link">Contact</a></li>
        </ul>
        <!--end::Start Navbar Links-->
        <!--begin::End Navbar Links-->
        <ul class="navbar-nav ms-auto">
          <!--begin::Navbar Search-->
          <li class="nav-item">
            <a class="nav-link" data-widget="navbar-search" href="#" role="button">
              <i class="bi bi-search"></i>
            </a>
          </li>
          <!--end::Navbar Search-->
          <!--begin::Messages Dropdown Menu-->
          <li class="nav-item dropdown">
            <a class="nav-link" data-bs-toggle="dropdown" href="#">
              <i class="bi bi-chat-text"></i>
              <span class="navbar-badge badge text-bg-danger">3</span>
            </a>
            <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end">
              <a href="#" class="dropdown-item">
                <!--begin::Message-->
                <div class="d-flex">
                  <div class="flex-shrink-0">
                    <img src="/assets/dist/assets/img/user1-128x128.jpg" alt="User Avatar"
                      class="img-size-50 rounded-circle me-3" />
                  </div>
                  <div class="flex-grow-1">
                    <h3 class="dropdown-item-title">
                      Brad Diesel
                      <span class="float-end fs-7 text-danger"><i class="bi bi-star-fill"></i></span>
                    </h3>
                    <p class="fs-7">Call me whenever you can...</p>
                    <p class="fs-7 text-secondary">
                      <i class="bi bi-clock-fill me-1"></i> 4 Hours Ago
                    </p>
                  </div>
                </div>
                <!--end::Message-->
              </a>
              <div class="dropdown-divider"></div>
              <a href="#" class="dropdown-item">
                <!--begin::Message-->
                <div class="d-flex">
                  <div class="flex-shrink-0">
                    <img src="/assets/dist/assets/img/user8-128x128.jpg" alt="User Avatar"
                      class="img-size-50 rounded-circle me-3" />
                  </div>
                  <div class="flex-grow-1">
                    <h3 class="dropdown-item-title">
                      John Pierce
                      <span class="float-end fs-7 text-secondary">
                        <i class="bi bi-star-fill"></i>
                      </span>
                    </h3>
                    <p class="fs-7">I got your message bro</p>
                    <p class="fs-7 text-secondary">
                      <i class="bi bi-clock-fill me-1"></i> 4 Hours Ago
                    </p>
                  </div>
                </div>
                <!--end::Message-->
              </a>
              <div class="dropdown-divider"></div>
              <a href="#" class="dropdown-item">
                <!--begin::Message-->
                <div class="d-flex">
                  <div class="flex-shrink-0">
                    <img src="/assets/dist/assets/img/user3-128x128.jpg" alt="User Avatar"
                      class="img-size-50 rounded-circle me-3" />
                  </div>
                  <div class="flex-grow-1">
                    <h3 class="dropdown-item-title">
                      Nora Silvester
                      <span class="float-end fs-7 text-warning">
                        <i class="bi bi-star-fill"></i>
                      </span>
                    </h3>
                    <p class="fs-7">The subject goes here</p>
                    <p class="fs-7 text-secondary">
                      <i class="bi bi-clock-fill me-1"></i> 4 Hours Ago
                    </p>
                  </div>
                </div>
                <!--end::Message-->
              </a>
              <div class="dropdown-divider"></div>
              <a href="#" class="dropdown-item dropdown-footer">See All Messages</a>
            </div>
          </li>
          <!--end::Messages Dropdown Menu-->
          <!--begin::Notifications Dropdown Menu-->
          <li class="nav-item dropdown">
            <a class="nav-link" data-bs-toggle="dropdown" href="#">
              <i class="bi bi-bell-fill"></i>
              <span class="navbar-badge badge text-bg-warning">15</span>
            </a>
            <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end">
              <span class="dropdown-item dropdown-header">15 Notifications</span>
              <div class="dropdown-divider"></div>
              <a href="#" class="dropdown-item">
                <i class="bi bi-envelope me-2"></i> 4 new messages
                <span class="float-end text-secondary fs-7">3 mins</span>
              </a>
              <div class="dropdown-divider"></div>
              <a href="#" class="dropdown-item">
                <i class="bi bi-people-fill me-2"></i> 8 friend requests
                <span class="float-end text-secondary fs-7">12 hours</span>
              </a>
              <div class="dropdown-divider"></div>
              <a href="#" class="dropdown-item">
                <i class="bi bi-file-earmark-fill me-2"></i> 3 new reports
                <span class="float-end text-secondary fs-7">2 days</span>
              </a>
              <div class="dropdown-divider"></div>
              <a href="#" class="dropdown-item dropdown-footer"> See All Notifications </a>
            </div>
          </li>
          <!--end::Notifications Dropdown Menu-->
          <!--begin::Fullscreen Toggle-->
          <li class="nav-item">
            <a class="nav-link" href="#" data-lte-toggle="fullscreen">
              <i data-lte-icon="maximize" class="bi bi-arrows-fullscreen"></i>
              <i data-lte-icon="minimize" class="bi bi-fullscreen-exit" style="display: none"></i>
            </a>
          </li>
          <!--end::Fullscreen Toggle-->
          <!--begin::User Menu Dropdown-->
          <li class="nav-item dropdown user-menu">
            <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">
              <img src="/assets/dist/assets/img/fs-round.png" class="user-image rounded-circle shadow"
                alt="User Image" />
              <span class="d-none d-md-inline">Sabbir_Ahmed</span>
            </a>
            <ul class="dropdown-menu dropdown-menu-lg dropdown-menu-end">
              <!--begin::User Image-->
              <li class="user-header text-bg-primary">
                <img src="/assets/dist/assets/img/fs-round.png" class="rounded-circle shadow" alt="User Image" />
                <p>
                  Sabbir_Ahmed - Web Developer
                  <small>Member since Nov. 2023</small>
                </p>
              </li>
              <!--end::User Image-->
              <!--begin::Menu Body-->
              <li class="user-body">
                <!--begin::Row-->
                <div class="row">
                  <div class="col-4 text-center"><a href="#">Followers</a></div>
                  <div class="col-4 text-center"><a href="#">Sales</a></div>
                  <div class="col-4 text-center"><a href="#">Friends</a></div>
                </div>
                <!--end::Row-->
              </li>
              <!--end::Menu Body-->
              <!--begin::Menu Footer-->
              <li class="user-footer">
                <a href="#" class="btn btn-default btn-flat">Profile</a>
                <a href="#" class="btn btn-default btn-flat float-end">Sign out</a>
              </li>
              <!--end::Menu Footer-->
            </ul>
          </li>
          <!--end::User Menu Dropdown-->
        </ul>
        <!--end::End Navbar Links-->
      </div>
      <!--end::Container-->
    </nav>
    <!--end::Header-->
    <!--begin::Sidebar-->
     
     <aside class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
      <!--begin::Sidebar Brand-->
      <div class="sidebar-brand">
        <!--begin::Brand Link-->
         <router-link to="/" class="brand-link">
          <!--begin::Brand Image-->
          <img src="/assets/dist/assets/img/adminG.png" alt="AdminLTE Logo" class="brand-image opacity-75 shadow rounded-circle" />
          <!--end::Brand Image-->
          <!--begin::Brand Text-->
          <span class="brand-text fw-bold">RESTAURANT</span>
          <!--end::Brand Text-->
        </router-link>
        <!--end::Brand Link-->
      </div>
      <!--end::Sidebar Brand-->
      <!--begin::Sidebar Wrapper-->
      <div class="sidebar-wrapper">
        <nav class="mt-2">
          <!--begin::Sidebar Menu-->
          <ul class="nav sidebar-menu flex-column" data-lte-toggle="treeview" role="menu" data-accordion="false">
            <!-- DashBoard========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-speedometer"></i>
                <p>
                  Dashboard
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/" class="nav-link">
                    <i class="nav-icon bi bi-circle"></i>
                    <p>Home</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Customer Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-people-fill"></i>
                <p>
                  Customer
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/customers/create" class="nav-link">
                    <i class="nav-icon bi bi-person-plus-fill"></i>
                    <p>Create Customer</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/customers" class="nav-link">
                    <i class="nav-icon bi bi-person-lines-fill"></i>
                    <p>Manage Customer</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Products Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi bi-egg-fried"></i>
                <p>
                  Menu
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/products/create" class="nav-link">
                    <i class="nav-icon bi bi-plus-square-fill"></i>
                    <p>Create Menu Item</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/products" class="nav-link">
                    <i class="nav-icon bi bi-list-ul"></i>
                    <p>All Menu Items</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Tables Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-table"></i>
                <p>
                  Tables
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/tables/create" class="nav-link">
                    <i class="nav-icon bi bi-plus-square-fill"></i>
                    <p>Create Table</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/tables" class="nav-link">
                    <i class="nav-icon bi bi-list-check"></i>
                    <p>Manage Table</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/tables/book_table" class="nav-link">
                    <i class="nav-icon bi bi-grid-3x3"></i>
                    <p>Table Reservation</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Order Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-cart-check-fill"></i>
                <p>
                  Order
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/orders/create" class="nav-link">
                    <i class="nav-icon bi bi-plus-square-fill"></i>
                    <p>Create Order</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/orders" class="nav-link">
                    <i class="nav-icon bi bi-card-list"></i>
                    <p>Manage Order</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- MoneyReceipt Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-currency-dollar"></i>
                <p>
                  Money Receipt
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/money_receipts/create" class="nav-link">
                    <i class="bi bi-file-earmark-plus-fill"></i>
                    <p>Create Money Receipt</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/money_receipts" class="nav-link">
                    <i class="bi bi-cash-coin"></i>
                    <p>Manage Money Receipt</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Raw-Materials Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-box-seam"></i>
                <p>
                  Raw-Materials
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/raw_materials/create" class="nav-link">
                    <i class="bi bi-file-earmark-plus-fill"></i>
                    <p>Create Raw-Materials</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/raw_materials" class="nav-link">
                    <i class="bi bi-truck"></i>
                    <p>Manage Raw-Materials</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Purchase Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-bag-plus-fill"></i>
                <p>
                  Purchase
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/orders/create" class="nav-link">
                    <i class="nav-icon bi bi-plus-square-fill"></i>
                    <p>Create Purchase</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/purchases" class="nav-link">
                    <i class="nav-icon bi bi-card-list"></i>
                    <p>Manage Purchase</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Supplier Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-people"></i>
                <p>
                  Supplier
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
              <ul class="nav nav-treeview">
                <li class="nav-item">
                  <router-link to="/suppliers/create" class="nav-link">
                    <i class="nav-icon bi bi-person-plus-fill"></i>
                    <p>Create Supplier</p>
                  </router-link>
                </li>
                <li class="nav-item">
                  <router-link to="/suppliers" class="nav-link">
                    <i class="nav-icon bi bi-person-lines-fill"></i>
                    <p>Manage Supplier</p>
                  </router-link>
                </li>
              </ul>
            </li>

            <!-- Logout Menus ========== -->
            <li class="nav-item">
              <a href="#" class="nav-link active">
                <i class="nav-icon bi bi-box-arrow-right"></i>
                <p>
                  Log-Out
                  <i class="nav-arrow bi bi-chevron-right"></i>
                </p>
              </a>
            </li>

          </ul>
          <!--end::Sidebar Menu-->
        </nav>
      </div>
      <!--end::Sidebar Wrapper-->
    </aside>
    <!--end::Sidebar-->
    <!--begin::App Main-->
    <main class="app-main">
      <!--begin::App Content Header-->
     <router-view></router-view> 
      <!--end::App Content-->
    </main>
    <!--end::App Main-->
    <!--begin::Footer-->
    <footer class="app-footer">
      <!--begin::To the end-->
      <div class="float-end d-none d-sm-inline">Anything you want</div>
      <!--end::To the end-->
      <!--begin::Copyright-->
      <strong>
        Copyright &copy; 2014-2025&nbsp;
        <a href="https://sabbirbd.intelsofts.com" class="text-decoration-none">SabbirBD</a>.
      </strong>
      All rights reserved.
      <!--end::Copyright-->
    </footer>
    <!--end::Footer-->
  </div>
     
</template>