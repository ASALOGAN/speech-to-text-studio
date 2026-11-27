
/**
 * Module dependencies.
 */

var express = require('express');
var session = require('express-session');
var favicon = require('serve-favicon');
var path = require('path');
var fs = require('fs');
var logger = require('morgan');
var bodyParser = require('body-parser');
//var multer = require('multer');
var errorHandler = require('errorhandler');
var cookieParser = require('cookie-parser');
var methodOverride = require('method-override');
var serveStatic = require('serve-static');
var passport = require('passport');
var LocalStrategy = require('passport-local').Strategy;
var GoogleStrategy = require('passport-google-oauth').OAuth2Strategy;
var MicrosoftOIDCStrategy = require('passport-azure-ad').OIDCStrategy;
var CSStore = require('./edmodules/user/csession-store')(session);
var compression = require('compression');
//const frameguard = require('frameguard');


var app = module.exports = express();

// Configuration

app.set('port', process.env.PORT || 80);
app.set('views',  __dirname + '/views');
app.set('view engine', 'pug');
var accessLogStream = fs.createWriteStream('/svr/logs/access.log', {flags: 'a'});
app.use(logger(':date[iso] ":method :url HTTP/:http-version" :status :response-time ms :res[content-length] ":referrer" ":user-agent"', {stream: accessLogStream}));
app.use(compression());
app.use(favicon( __dirname + '/public/favicon.ico'));
//app.use(frameguard({ action: 'SAMEORIGIN' }));


app.use(methodOverride());
app.use(cookieParser());
app.use(session({ resave: true, saveUninitialized: true, secret: "pubdev50 server test",
		  cookie: { path: "/", SameSite: "None" }, store: new CSStore  }));

//app.use(passport.initialize());

app.use(bodyParser.json({limit: '50mb'}));
app.use(bodyParser.urlencoded({ limit: '50mb', parameterLimit: 7000, extended: true })); // ND 22 June
//app.use(multer());


var passport_local_auth = require( __dirname + '/edmodules/util/passport_local_auth');
var passport_other = require( __dirname + '/edmodules/util/passport_other');
var passport_microsoft = require( __dirname + '/edmodules/util/passport_microsoft');
passport.use(new LocalStrategy(passport_local_auth.authenticate));
passport.use(new GoogleStrategy({
    callbackURL: 'https://www.edcite-dev.com/auth/google/return',
    clientID: '329894527090-il690m4aq33kcfucj3gflbnk0f4vo029.apps.googleusercontent.com',
    clientSecret: 'uDV4iTh6hiSx8thFOBsfjReD',
    userProfileURL: 'https://www.googleapis.com/oauth2/v3/userinfo'
  }, passport_other.googleVerify
));

passport.use(new MicrosoftOIDCStrategy({
    identityMetadata: 'https://login.microsoftonline.com/common/.well-known/openid-configuration',
    clientID: 'aead18f1-cc7f-4839-b9b4-8bbc65e64566',
    clientSecret: 'FB9SDQR/h5jgDDF6S3VrvRPJaMwUNb/uc2bDwcCXnp4=',
    validateIssuer: false,
    responseType: 'code id_token',
    responseMode: 'form_post',
    redirectUrl: 'https://www.edcite-dev.com/microsoft/auth/return',
    issuer: null,
    useCookieInsteadOfSession: true,
    scope: ['email'],
    cookieEncryptionKeys: [
        { 'key': '12345678901234567890123456789012', 'iv': '123456789012' },
        { 'key': 'abcdefghijklmnopqrstuvwxyzabcdef', 'iv': 'abcdefghijkl' }
    ]
  }, passport_microsoft.verify
));

app.use(passport.initialize());
app.use(passport.session()); 
// Routes
require('./routes')(app);
app.use(express.static(path.join(__dirname, 'public')));
app.use(serveStatic(__dirname + '/public'));

// error handling middleware should be loaded after the loading the routes
if ('development' == app.get('env')) {
  //app.use(errorHandler({ dumpExceptions: true, showStack: true })); 
}

var http = require('http');
var https = require('https');
var options = {
  key: fs.readFileSync('/home/ubuntu/keys/edsslnp.key'),
  cert: fs.readFileSync('/home/ubuntu/keys/rapidws.crt'),
  ca: fs.readFileSync('/home/ubuntu/keys/intermediate.crt')
};

app.listen(app.get('port'), function(){
  console.log('Express server listening on port ' + app.get('port'));
});

