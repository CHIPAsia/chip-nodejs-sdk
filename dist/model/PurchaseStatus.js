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
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
/**
* Enum class PurchaseStatus.
* @enum {}
* @readonly
*/
var PurchaseStatus = exports["default"] = /*#__PURE__*/function () {
  function PurchaseStatus() {
    _classCallCheck(this, PurchaseStatus);
    /**
     * value: "created"
     * @const
     */
    _defineProperty(this, "created", "created");
    /**
     * value: "sent"
     * @const
     */
    _defineProperty(this, "sent", "sent");
    /**
     * value: "viewed"
     * @const
     */
    _defineProperty(this, "viewed", "viewed");
    /**
     * value: "error"
     * @const
     */
    _defineProperty(this, "error", "error");
    /**
     * value: "cancelled"
     * @const
     */
    _defineProperty(this, "cancelled", "cancelled");
    /**
     * value: "overdue"
     * @const
     */
    _defineProperty(this, "overdue", "overdue");
    /**
     * value: "expired"
     * @const
     */
    _defineProperty(this, "expired", "expired");
    /**
     * value: "blocked"
     * @const
     */
    _defineProperty(this, "blocked", "blocked");
    /**
     * value: "hold"
     * @const
     */
    _defineProperty(this, "hold", "hold");
    /**
     * value: "released"
     * @const
     */
    _defineProperty(this, "released", "released");
    /**
     * value: "preauthorized"
     * @const
     */
    _defineProperty(this, "preauthorized", "preauthorized");
    /**
     * value: "paid"
     * @const
     */
    _defineProperty(this, "paid", "paid");
    /**
     * value: "cleared"
     * @const
     */
    _defineProperty(this, "cleared", "cleared");
    /**
     * value: "settled"
     * @const
     */
    _defineProperty(this, "settled", "settled");
    /**
     * value: "chargeback"
     * @const
     */
    _defineProperty(this, "chargeback", "chargeback");
    /**
     * value: "refunded"
     * @const
     */
    _defineProperty(this, "refunded", "refunded");
  }
  return _createClass(PurchaseStatus, null, [{
    key: "constructFromObject",
    value:
    /**
    * Returns a <code>PurchaseStatus</code> enum value from a Javascript object name.
    * @param {Object} data The plain JavaScript object containing the name of the enum value.
    * @return {module:model/PurchaseStatus} The enum <code>PurchaseStatus</code> value.
    */
    function constructFromObject(object) {
      return object;
    }
  }]);
}();