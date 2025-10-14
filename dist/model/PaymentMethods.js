"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _ApiClient = _interopRequireDefault(require("../ApiClient"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
/**
 * The PaymentMethods model module.
 * @module model/PaymentMethods
 * @version v1
 */
var PaymentMethods = /*#__PURE__*/function () {
  /**
   * Constructs a new <code>PaymentMethods</code>.
   * @alias module:model/PaymentMethods
   */
  function PaymentMethods() {
    _classCallCheck(this, PaymentMethods);
    PaymentMethods.initialize(this);
  }

  /**
   * Initializes the fields of this object.
   * This method is used by the constructors of any subclasses, in order to implement multiple inheritance (mix-ins).
   * Only for internal use.
   */
  return _createClass(PaymentMethods, null, [{
    key: "initialize",
    value: function initialize(obj) {}

    /**
     * Constructs a <code>PaymentMethods</code> from a plain JavaScript object, optionally creating a new instance.
     * Copies all relevant properties from <code>data</code> to <code>obj</code> if supplied or a new instance if not.
     * @param {Object} data The plain JavaScript object bearing properties of interest.
     * @param {module:model/PaymentMethods} obj Optional instance to populate.
     * @return {module:model/PaymentMethods} The populated <code>PaymentMethods</code> instance.
     */
  }, {
    key: "constructFromObject",
    value: function constructFromObject(data, obj) {
      if (data) {
        obj = obj || new PaymentMethods();
        if (data.hasOwnProperty('available_payment_methods')) {
          obj['available_payment_methods'] = _ApiClient["default"].convertToType(data['available_payment_methods'], ['String']);
        }
        if (data.hasOwnProperty('by_country')) {
          obj['by_country'] = _ApiClient["default"].convertToType(data['by_country'], {
            'String': ['String']
          });
        }
        if (data.hasOwnProperty('country_names')) {
          obj['country_names'] = _ApiClient["default"].convertToType(data['country_names'], {
            'String': 'String'
          });
        }
        if (data.hasOwnProperty('names')) {
          obj['names'] = _ApiClient["default"].convertToType(data['names'], {
            'String': 'String'
          });
        }
        if (data.hasOwnProperty('card_methods')) {
          obj['card_methods'] = _ApiClient["default"].convertToType(data['card_methods'], ['String']);
        }
      }
      return obj;
    }
  }]);
}();
/**
 * @member {Array.<String>} available_payment_methods
 */
PaymentMethods.prototype['available_payment_methods'] = undefined;

/**
 * Payment method names (as returned by `available_payment_methods`) grouped by country codes they are available in. `any` key returns names of payment method available in all countries.
 * @member {Object.<String, Array.<String>>} by_country
 */
PaymentMethods.prototype['by_country'] = undefined;

/**
 * Human-readable names corresponding to country codes as returned by `by_country` property. `any` code is also decoded to `Other`.
 * @member {Object.<String, String>} country_names
 */
PaymentMethods.prototype['country_names'] = undefined;

/**
 * Human-readable names of payment methods as returned by `available_payment_methods` property.
 * @member {Object.<String, String>} names
 */
PaymentMethods.prototype['names'] = undefined;

/**
 * @member {Array.<String>} card_methods
 */
PaymentMethods.prototype['card_methods'] = undefined;
var _default = exports["default"] = PaymentMethods;