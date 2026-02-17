/* ===== Tree node constructor ===== */
function TreeNode(text, open){
  this.text = text;
  this.open = open || false;
  this.children = [];
  this.x;
  this.y;
}

/* ===== Add children helper ===== */
function addChildren(parent){
  for(let i = 1; i < arguments.length; i++){
    parent.children.push(arguments[i]);
  }
}

/* ===== Root ===== */
const root = new TreeNode("Root", true);

/* ===== Level 2 ===== */
const docs = new TreeNode("Documents", true);
const media = new TreeNode("Media", true);
const system = new TreeNode("System", true);
const projects = new TreeNode("Projects", true);

/* ===== Level 3 ===== */
const reports = new TreeNode("Reports", true);
const letters = new TreeNode("Letters");
const finance = new TreeNode("Finance", true);

const photos = new TreeNode("Photos", true);
const videos = new TreeNode("Videos", true);
const audio  = new TreeNode("Audio");

const configs = new TreeNode("Configs", true);
const logs = new TreeNode("Logs");

const projA = new TreeNode("Project A", true);
const projB = new TreeNode("Project B", true);

/* ===== Level 4 ===== */
const rpt2023 = new TreeNode("2023", true);
const rpt2024 = new TreeNode("2024", true);
const invoices = new TreeNode("Invoices");
const taxes = new TreeNode("Taxes");

const family = new TreeNode("Family", true);
const travel = new TreeNode("Travel", true);
const events = new TreeNode("Events");

const movies = new TreeNode("Movies");
const clips = new TreeNode("Clips");

const net = new TreeNode("Network", true);
const ui  = new TreeNode("UI");

const a_src = new TreeNode("src", true);
const a_docs = new TreeNode("docs");

const b_src = new TreeNode("src", true);
const b_test = new TreeNode("test", true);

/* ===== Level 5 ===== */
const jan = new TreeNode("Jan");
const feb = new TreeNode("Feb");
const mar = new TreeNode("Mar");

const trip1 = new TreeNode("Trip 1");
const trip2 = new TreeNode("Trip 2");

const wifi = new TreeNode("WiFi", true);
const vpn  = new TreeNode("VPN", true);

const a_api = new TreeNode("api");
const a_core = new TreeNode("core", true);

const b_unit = new TreeNode("unit");
const b_int  = new TreeNode("integration", true);

/* ===== Level 6 ===== */
const wifiHome = new TreeNode("Home", true);
const wifiOffice = new TreeNode("Office");

const vpnProd = new TreeNode("Prod");
const vpnDev  = new TreeNode("Dev", true);

const core_auth = new TreeNode("auth", true);
const core_db   = new TreeNode("db");

const int_api = new TreeNode("api", true);

/* ===== Level 7 ===== */
const homeRouter = new TreeNode("Router", true);
const homeMesh   = new TreeNode("Mesh");

const devCfg = new TreeNode("Configs", true);

const auth_v1 = new TreeNode("v1");
const auth_v2 = new TreeNode("v2", true);

const api_tests = new TreeNode("tests", true);

/* ===== Level 8 ===== */
const router_v1 = new TreeNode("v1");
const router_v2 = new TreeNode("v2", true);

const yaml = new TreeNode("yaml", true);
const json = new TreeNode("json");

const v2_patch = new TreeNode("patch");

const tests_unit = new TreeNode("unit");
const tests_perf = new TreeNode("perf", true);

/* ===== Level 9 ===== */
const yaml_v1 = new TreeNode("v1");
const yaml_v2 = new TreeNode("v2");

const perf_small = new TreeNode("small");
const perf_large = new TreeNode("large");

/* ===== Wiring ===== */

/* root */
addChildren(root, docs, media, system, projects);

/* docs */
addChildren(docs, reports, letters, finance);
addChildren(reports, rpt2023, rpt2024);
addChildren(rpt2023, jan, feb, mar);
addChildren(finance, invoices, taxes);

/* media */
addChildren(media, photos, videos, audio);
addChildren(photos, family, travel, events);
addChildren(travel, trip1, trip2);
addChildren(videos, movies, clips);

/* system */
addChildren(system, configs, logs);
addChildren(configs, net, ui);
addChildren(net, wifi, vpn);

/* wifi */
addChildren(wifi, wifiHome, wifiOffice);
addChildren(wifiHome, homeRouter, homeMesh);
addChildren(homeRouter, router_v1, router_v2);

/* vpn */
addChildren(vpn, vpnProd, vpnDev);
addChildren(vpnDev, devCfg);
addChildren(devCfg, yaml, json);
addChildren(yaml, yaml_v1, yaml_v2);

/* projects */
addChildren(projects, projA, projB);

/* project A */
addChildren(projA, a_src, a_docs);
addChildren(a_src, a_api, a_core);
addChildren(a_core, core_auth, core_db);
addChildren(core_auth, auth_v1, auth_v2);
addChildren(auth_v2, v2_patch);

/* project B */
addChildren(projB, b_src, b_test);
addChildren(b_test, b_unit, b_int);
addChildren(b_int, int_api);
addChildren(int_api, api_tests);
addChildren(api_tests, tests_unit, tests_perf);
addChildren(tests_perf, perf_small, perf_large);

/* ===== Single tree ===== */
const tree = [root];


function printTree(element, depth, row){
  depth = depth || 0;
  row = row || 0;

  const currentRow = row;

  console.log(
    " ".repeat(depth * 2) +
    element.text +
    " (depth=" + depth + ", row=" + currentRow + ")"
  );

  let spacing = 40;

  node(
    element.text,
    currentRow * 30,      // y
    120 + depth * spacing, 120,
    870,
    895,
    820,
    220 + depth * spacing, 60,
    300 + depth * spacing, 160
  );
  

  element.x=120 + depth * spacing+15;
  element.y=currentRow*30;

  if(depth>0){
  dottedH(element.x-40,element.y+10, 40);
    if(element.children.length>0){
      triangle(element.x-40-2,element.y+10,"right");
  }
  }

  row++; // next row after this element

  let counter=-1;

  // recurse children and keep updating row
  for(let i = 0; i < element.children.length; i++){
    row = printTree(element.children[i], depth + 1, row);
    counter=i;
  }

  if(counter!=-1){
        dottedV(element.x,element.y+15, element.children[counter].y-(element.y+15)+15);
     
  }

  return row;
}






printTree(root);


